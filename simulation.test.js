import {test} from 'node:test'
import assert from 'node:assert/strict'
import {balances,project,stations,wear} from './simulation.js'

test('Partida doble y conciliación de todos los hitos de la constructora',()=>{
 for(const s of [1,2,3,4]){
 const steps=project(s)
 assert.equal(steps.length,11)
 for(const [i,e] of steps.entries()){
 assert.ok(stations[e.site])
 assert.equal(e.rows.reduce((sum,[,n])=>sum+n,0),0)
 const b=balances(i+1,s)
 assert.equal(b.assets,b.liabilities+b.equity)
 assert.equal(b.net,b.sales-b.cost-b.admin-b.tax)
 }
 const b=balances(11,s)
 assert.equal(b.assets,198*s)
 assert.equal(b.amounts.Banco,133*s)
 assert.equal(b.amounts.Materiales,15*s)
 assert.equal(b.amounts['Obra en curso'],0)
 assert.equal(b.amounts['Anticipo de cliente'],0)
 assert.equal(b.base,30*s)
 assert.equal(b.tax,7.5*s)
 assert.equal(b.net,20.5*s)
 assert.equal(b.liabilities,77.5*s)
 }
})
test('Anticipo, transferencia de inventarios y depreciación',()=>{
 assert.equal(balances(6).sales,0)
 assert.equal(balances(6).amounts['Obra en curso'],35)
 assert.equal(balances(8).cost,35)
 assert.equal(balances(10).cost,45)
 assert.equal(balances(9).amounts.Banco,balances(10).amounts.Banco)
 for(let i=0;i<=5;i++){
 const w=wear(i)
 assert.equal(w.total+w.book,w.cost)
 assert.equal(w.book,60-10*i)
 }
})
