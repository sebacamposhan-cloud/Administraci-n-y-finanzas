import {mountGlossary} from './glossary.js'
import {stations,journalCases,explainLine,postingError} from "./simulation.js"
import {fmt,number,classes,canonical} from "./ledger.js"

import {shuffle} from './bank.js'

export const symbols=[
 '<rect x="19" y="13" width="44" height="57" rx="5"/><path d="m27 30 4 4 7-9m-11 21 4 4 7-9m5-11h12m-12 16h12M27 60h28"/>',
 '<path d="M40 24Q27 13 8 18v43q20-5 32 6 12-11 32-6V18q-19-5-32 6v43M17 30l14 3m-14 9 14 3m18-12 14-3m-14 15 14-3"/>',
 '<rect x="9" y="12" width="62" height="56" rx="5"/><path d="M9 28h62M40 28v40M17 40h15m16 0h15M17 53h15m16 0h15"/>'
]
export function portalCards(){
 return `<div class="welcome"><div class="eyebrow">Construcción Civil &nbsp; / &nbsp; Administración y Finanzas</div>
 <h1>¿Cómo quieres estudiar?</h1>
 <div class="portals">${[
 ['home','Test','Empieza por las definiciones de cada materia y avanza hasta los exámenes generales.','Ver rutas'],
 ['learn','Lecciones','Estudia las tres materias con ejemplos resueltos y práctica inmediata.','Abrir biblioteca'],
 ['site','Asientos contables','Lee el enunciado y completa el Debe y el Haber. Resuelve casos de 1, 3, 4 o 5 asientos.','Resolver un asiento']
 ].map(([action,name,description,link],i)=>`<button class="portal" data-act="${action}">
 <span class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${symbols[i]}</svg></span>
 <span class="portalname">${name}</span><span class="desc">${description}</span><span class="jump">${link} <span>→</span></span></button>`).join('')}</div></div>`
}

export function siteView(state,save,view){
 const find=id=>document.getElementById(id)
 const previous=state.postings
 const progress=state.postings??={index:0,filter:-1,solved:[]}
 const solved=new Set(progress.solved)
 const ids=shuffle(journalCases.map((_,i)=>i))
 const order=[]
 for(const done of [false,true]){
 const pool=ids.filter(i=>solved.has(i)===done)
 const short=pool.filter(i=>!journalCases[i].steps)
 const long=pool.filter(i=>journalCases[i].steps)
 while(long.length)order.push(long.pop(),...short.splice(0,2))
 order.push(...short)
 }
 const stepsOf=item=>item.steps??[item]
 // Al volver, conservar el caso y filtro elegidos si aún queda por resolver.
 let filter=previous?.filter??-1
 const visible=order.filter(i=>filter<0||journalCases[i].zone===filter)
 let index=previous&&!solved.has(previous.index)&&visible.includes(previous.index)?previous.index:visible[0]
 const drafts=new Map()
 const cash=n=>n?'$'+fmt(n):'—'
 const subset=()=>order.filter(i=>filter<0||journalCases[i].zone===filter)
 view(`<div id="construction">
 <div class="eyebrow">Práctica de Debe y Haber</div><h1>Asientos contables</h1>

 <div class="spread pager"><div class="row"><button data-post="prev">← Anterior</button><b id="position"></b><button class="primary" data-post="next">Siguiente →</button></div>
 <div class="row"><select aria-label="Filtrar por tema" id="area">${['Práctica mixta',...stations].map((n,i)=>`<option value="${i-1}">${n}</option>`).join('')}</select><select aria-label="Ir al ejemplo" id="goCase"></select></div></div>
 <section id="mission" aria-live="polite"></section>

 <div id="tally"></div>
 <details><summary>¿Cómo elijo entre Debe y Haber?</summary><p>Primero identifica las cuentas que cambian. Después decide si cada una aumenta o disminuye.</p>
 <p><b class="debit">Debe</b> · Aumentan activos, costos y gastos. Disminuyen pasivos, patrimonio e ingresos.</p>
 <p><b class="credit">Haber</b> · Aumentan pasivos, patrimonio e ingresos. Disminuyen activos, costos y gastos. La depreciación acumulada aumenta al Haber porque corrige un activo.</p>
 <p>Comprueba que la suma del Debe coincida con la del Haber. Revisa también el sentido de cada movimiento. CP significa corto plazo y LP, largo plazo.</p></details>
 <small>Casos independientes en pesos chilenos. Se omiten impuestos y descuentos de remuneraciones para aislar cada asiento.</small></div>`,2)
 const root=find('construction')
 const updateTerms=mountGlossary(root,()=>find('mission').innerText)

 function chooseArea(i){
 filter=i
 index=subset()[0]
 render()
 }
 function answer(item,key){
 const order=drafts.get(index).get(key).input.map(([name])=>canonical(name))
 const rows=item.rows.every(([name])=>order.includes(name))
   ? [...item.rows].sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]))
   : item.rows
 const sum=item.rows.reduce((s,r)=>s+r[1],0)
 return `<div class="scroll"><table class="journal"><thead><tr><th>Cuenta</th><th class="debit">Debe</th><th class="credit">Haber</th></tr></thead><tbody>
 ${rows.map(row=>`<tr><td>${row[0]}<small>${explainLine(row)}</small></td><td class="debit">${cash(row[1])}</td><td class="credit">${cash(row[2])}</td></tr>`).join('')}
 <tr><td>Total</td><td>${cash(sum)}</td><td>${cash(sum)}</td></tr></tbody></table></div>
 <aside><b>¿Por qué se registra así?</b><p>${item.why}</p></aside>`
 }
 function table(item,key){
 if(!drafts.get(index).has(key)){
 const choices=[...new Set(item.rows.map(([name])=>name))].sort((a,b)=>a.localeCompare(b,'es'))
 drafts.get(index).set(key,{choices,input:item.rows.map(()=>['','','',''])})
 }
 const {choices,input}=drafts.get(index).get(key)
 return `<section class="operation">
 ${journalCases[index].steps?`<b>Asiento ${key+1}</b><p>${item.prompt}</p>`:''}
 <datalist id="suggestions-${key}">${choices.map(n=>`<option value="${n}"></option>`).join('')}</datalist>
 <table class="big-ledger"><thead><tr><th>Cuenta</th><th>Clasificación</th><th class="debit">DEBE</th><th class="credit">HABER</th></tr></thead>
 <tbody>${input.map((_,i)=>`<tr>
 <td><input aria-label="Cuenta ${i+1}" list="suggestions-${key}" autocomplete="off" placeholder="Nombre de cuenta" maxlength="90"></td>
 <td><select aria-label="Clasificación ${i+1}"><option value="">Elige la clase</option>${classes.map(c=>`<option>${c}</option>`).join('')}</select></td>
 ${['Debe','Haber'].map(l=>`<td><label><span>${l.toUpperCase()}</span><input aria-label="${l} ${i+1}" inputmode="numeric" placeholder="$ 0"></label></td>`).join('')}</tr>`).join('')}</tbody>
 <tfoot><tr><th colspan="2">Totales</th><td class="debit debitSum"></td><td class="credit creditSum"></td></tr></tfoot></table>
 <small class="totals"></small><p role="status" class="bad feedback"></p></section>`
 }
 function form(item){
 if(!drafts.has(index))drafts.set(index,new Map())
 const steps=stepsOf(item)
 return `<form id="posting"><small><b>El orden de las filas no se evalúa.</b> Puedes empezar por el Debe o el Haber. Clasifica cada cuenta y anota su monto en pesos en la columna correcta. Cada asiento debe cuadrar por separado.</small>
 ${steps.map(table).join('')}
 <div class="row"><button class="primary">Comprobar ${steps.length===1?'asiento':'los '+steps.length+' asientos'}</button><button type="button" data-post="show">Ver solución</button></div>
 <p role="status" id="notice"></p></form>`
 }
 function bindTable(form,item,key){
 const draft=drafts.get(index).get(key)
  const fields=[...form.querySelectorAll('tbody tr')].map(row=>[...row.querySelectorAll('input,select')])
 fields.forEach((row,i)=>row.forEach((el,j)=>el.value=draft.input[i][j]))
 const read=()=>{
 draft.input=fields.map(row=>row.map(el=>el.value.trim()))
 const sums=[2,3].map((j,k)=>{
 const sum=draft.input.reduce((t,r)=>t+number(r[j]||'0'),0)
 form.querySelector(k?'.creditSum':'.debitSum').textContent=Number.isFinite(sum)?'$'+fmt(sum):'—'
 return sum
 })
 const gap=Math.abs(sums[0]-sums[1])
 form.querySelector('.totals').textContent=!Number.isFinite(gap)?'Usa pesos enteros.':gap?'Diferencia $'+fmt(gap):sums[0]?'Totales iguales · Falta comprobar las cuentas':''
 form.querySelector('.feedback').textContent=''
 find('notice').textContent=''
 }
 form.oninput=read;read()
 return ()=>{
 read()
 const error=postingError(item,draft.input)
 const feedback=form.querySelector('.feedback')
 feedback.textContent=error||'✓ Asiento correcto'
 feedback.className='feedback '+(error?'bad':'good')
 return !error
 }
 }
 function bindForm(item){
 const form=find('posting')
 const checks=stepsOf(item).map((step,i)=>bindTable(form.querySelectorAll('.operation')[i],step,i))
 form.onsubmit=e=>{
 e.preventDefault()
 const correct=checks.filter(check=>check()).length
 if(correct!==checks.length){
 find('notice').textContent=correct+' de '+checks.length+' correctos. Revisa las indicaciones bajo cada tabla.'
 form.querySelector('.feedback.bad').closest('.operation').scrollIntoView({block:'start'})
 return
 }
  if(!progress.solved.includes(index))progress.solved.push(index)
 render(item.steps?'✓ Caso completo · Todos los asientos correctos':'✓ Asiento correcto')
 find('mission').scrollIntoView()
 }
 }
 function render(message=''){
 const item=journalCases[index],ids=subset(),pos=ids.indexOf(index)
 progress.index=index;progress.filter=filter;save()
 find('area').value=filter
 find('goCase').innerHTML=ids.map((k,i)=>`<option value="${k}" ${k===index?'selected':''}>${i+1}. ${journalCases[k].title}</option>`).join('')
 find('position').textContent=(pos+1)+' / '+ids.length
 root.querySelector('[data-post=prev]').disabled=pos===0
 root.querySelector('[data-post=next]').textContent=pos===ids.length-1?'Volver al primero ↻':'Siguiente →'

 const show=!!message
 find('mission').innerHTML=`<div class="eyebrow">Enunciado · ${pos+1} de ${ids.length}</div>
 <h2>${item.steps?item.title+' · '+item.steps.length+' asientos':item.prompt}</h2>
 ${message?'<b class="good">'+message+'</b>':''}
 ${show?stepsOf(item).map((step,i)=>(item.steps?`<h3>Asiento ${i+1}</h3><p>${step.prompt}</p>`:'')+answer(step,i)).join(''):form(item)}
 <div class="row step-footer"><button data-post="prev" ${pos===0?'disabled':''}>← Anterior</button>${show?'<button data-post="try">Intentar de nuevo</button>':''}<button data-post="next">${pos===ids.length-1?'Volver al primero ↻':'Siguiente →'}</button></div>`
 if(!show)bindForm(item)
 updateTerms()
 find('tally').innerHTML=`<small>${progress.solved.length} de ${journalCases.length} casos resueltos en práctica</small><progress max="${journalCases.length}" value="${progress.solved.length}"></progress>`
 }
 find('area').onchange=e=>chooseArea(+e.target.value)
 find('goCase').onchange=e=>{index=+e.target.value;render()}
 root.onclick=e=>{
 const b=e.target.closest('[data-post]')
 if(!b)return
 const act=b.dataset.post

 if(act==='show'){render('Solución explicada');find('mission').scrollIntoView();return}
 if(act==='try')drafts.delete(index)

 if(act==='next'||act==='prev'){
 const ids=subset()
 index=ids[(ids.indexOf(index)+(act==='next'?1:-1)+ids.length)%ids.length]
 }
 render()
 if(!b.isConnected)find('mission').scrollIntoView({block:'start'})
 }
 render()

}
