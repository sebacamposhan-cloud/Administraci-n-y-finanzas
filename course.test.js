import test from 'node:test'
import assert from 'node:assert/strict'
import {course,chapter,journal,sheet,checks} from './course.js'
import {bank,reserve,integrated,worksheet,calc} from './bank.js'
import {account,entries,classification,situations} from './ledger.js'
import {lessons} from './material.js'

test('Cobertura del banco, reserva y generadores por materia',()=>{
 assert.equal(course.length,lessons.length)
 const all=[...bank,...reserve]
 assert.equal(all.length,755)
 for(const q of [...entries,...classification,...situations])all.push({...q,m:1})
 for(const m of [0,1,2]){
  all.push(integrated(m,20))
  for(let i=0;i<18;i++)all.push({...calc(m,i,20),m})
 }
 for(const mode of ['columns','classified','income'])all.push({...worksheet(mode,21),m:2})
 for(const q of all){
  const i=chapter(q)
  assert.equal(Math.floor(i/5),q.m,q.id+' '+q.f)
  assert.ok(course[i][2]&&checks[i][1])
 }
 for(const i of course.keys())assert.ok(bank.filter(q=>chapter(q)===i).length>=2)
 assert.equal(chapter({m:1,f:'Desconocido'}),-1)
})
test('Todos los asientos del ejemplo usan el plan de cuentas y la hoja cuadra',()=>{
 for(const [,d,h] of journal)assert.ok(account(d)&&account(h))
 for(const [i,total] of sheet.at(-1).entries()){
  if(i)assert.equal(total,sheet.slice(0,-1).reduce((s,row)=>s+row[i],0))
 }
 for(const [,d,h,sd,sa,a,p,l,g] of sheet.slice(0,-2)){
  assert.equal(d-h,sd-sa)
  assert.equal(sd-sa,a+l-p-g)
 }
})

test('Introducción al IDPC y contraste entre rentas del trabajo y empresariales',async()=>{
 const {categoryPractice}=await import('./course.js')
 const intro=lessons[0].body
 assert.doesNotMatch(intro+course[0][2],/(grava|recae sobre) rentas de primera categoría/i)
 for(const idea of ['ganancias','capital','sueldo','honorarios','Impuesto Único','préstamo','base imponible'])assert.ok(intro.includes(idea),idea)
 assert.deepEqual(categoryPractice.map(row=>row[1]),[0,1,1,2])
})

import {units,unitFor} from './short-lessons.js'
import {paths} from './paths.js'
test('Doce lecturas breves por materia con práctica y enlaces de repaso',()=>{
 assert.deepEqual(units.map(group=>group.length),[12,12,12])
 assert.equal(new Set(units.flat().map(l=>l.id)).size,36)
 for(const [m,group] of units.entries())for(const l of group){
 assert.ok(l.definition&&l.difference&&l.example&&l.questions.length>=2)
 for(const id of l.questions)assert.equal(bank.find(q=>q.id===id)?.m,m,id)
 }
 for(const q of [...bank,...reserve,...paths.flat()])assert.ok(units[q.m][unitFor(q,chapter(q))],q.id)
})

test('El cálculo del IDPC se presenta después de sus conceptos',()=>{
 const tax=units[0]
 assert.doesNotMatch([tax[0].definition,tax[0].difference,tax[0].example].join(' '),/RLI|régimen general|créditos|×/)
 const before=tax.slice(0,7).map(l=>l.definition+' '+l.difference).join(' ')
 for(const term of ['base imponible','renta líquida imponible (RLI)','régimen general','tasa'])assert.ok(before.includes(term))
 assert.match(tax[7].definition,/crédito tributario es .*IDPC antes de créditos =/)
})

test('La lección de RLI explica el motivo del ajuste antes de calcularlo',()=>{
 const unit=units[0][2]
 assert.match(unit.definition,/¿Por qué se usa la RLI\? Porque/)
 assert.ok(unit.example.includes('Utilidad contable = $100.000 − $60.000 − $10.000 = $30.000'))
 assert.ok(unit.example.includes('RLI = $30.000 + $10.000 = $40.000'))
 assert.ok(unit.questions.includes('B220'))
})
