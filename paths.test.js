import test from 'node:test'
import assert from 'node:assert/strict'
import {paths,stageQuestions,pathProgress} from './paths.js'
import {finish} from './engine.js'
import {classes,account} from './ledger.js'

function attempt(stage,count=10){
 const list=stageQuestions(stage)
 const answers=list.slice(0,count).map(q=>!q.fields&&Array.isArray(q.v)?q.v.map(([n,d,h])=>[n,classes[account(n).k],d,h]):q.v)
 return finish({level:-1,stage,list,answers,conf:[]},[])
}
test('Rutas independientes, diez preguntas por nivel y avance con nueve aciertos',()=>{
 const results=[{level:4,pass:true},attempt(0,8),attempt(9,9)]
 assert.deepEqual(pathProgress(results),[0,1,0])
 assert.equal(paths.length,27)
 for(const [k,qs] of paths.entries()){
 assert.equal(new Set(qs.map(q=>q.id)).size,10)
 assert.equal(qs.length,10)
 assert.ok(qs.every(q=>q.m===Math.floor(k/9)&&q.t===Math.floor(k%9/3)))
 if(k%9===0)assert.ok(qs.every(q=>q.intro&&q.opts.includes(q.v)))
 const result=attempt(k)
 assert.ok(result.pass,k+' '+result.score)
 results.push(result)
 }
 assert.deepEqual(pathProgress(results),[9,9,9])
 assert.deepEqual(pathProgress([...results,attempt(0,0)]),[9,9,9])
})
