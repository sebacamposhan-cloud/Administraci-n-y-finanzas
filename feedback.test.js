import test from 'node:test'
import assert from 'node:assert/strict'
import {bank,reserve} from './bank.js'
import {explainResponse} from './feedback.js'

test('Explicación disponible con alternativas barajadas y preguntas omitidas',()=>{
 for(const q of [...bank,...reserve]){
 for(const x of [...(q.opts??[]),'?',undefined]){
 const info=explainResponse(q,x)
 assert.ok(info.method,q.id)
 assert.doesNotMatch(Object.values(info).join(' '),/undefined|NaN/)
 if(q.formula!=null&&q.opts?.includes(x)&&x!==q.v)assert.ok(info.mistake,q.id)
 }
 }
})
test('El IDPC, su complemento y ambos saldos se distinguen en el ejemplo',()=>{
 const get=(id,x)=>explainResponse(bank.find(q=>q.id===id),x)
 const tax=get('F5-0','Máx(0, RLI) × (1 − tasa)')
 assert.match(tax.mistake,/75 %/)
 assert.match(tax.example,/250.000/)
 assert.match(get('F7-0','Máx(0, IDPC − PPM)').mistake,/falta pagar/)
 assert.match(get('B26','Un PPM imputable').mistake,/anticipo/)
})
