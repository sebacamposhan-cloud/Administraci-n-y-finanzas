import {stations,journalCases,explainLine,postingError} from "./simulation.js"
import {fmt,number,classes} from "./ledger.js"
import {buildSite} from './model.js'
import {shuffle} from './bank.js'

export const symbols=[
 '<rect x="19" y="13" width="44" height="57" rx="5"/><path d="m27 30 4 4 7-9m-11 21 4 4 7-9m5-11h12m-12 16h12M27 60h28"/>',
 '<path d="M40 24Q27 13 8 18v43q20-5 32 6 12-11 32-6V18q-19-5-32 6v43M17 30l14 3m-14 9 14 3m18-12 14-3m-14 15 14-3"/>',
 '<path d="M40 6 70 23v34L40 74 10 57V23Zm0 34 30-17M40 40 10 23m30 17v34M25 15l30 17v17"/>'
]
export function portalCards(){
 return `<div class="welcome"><div class="eyebrow">Construcción Civil &nbsp; / &nbsp; Administración y Finanzas</div>
 <h1>¿Cómo quieres estudiar?</h1>
 <div class="portals">${[
 ['home','Test','Mide tu nivel, practica fórmulas o avanza en la ruta de dominio.','Configurar evaluación'],
 ['learn','Lecciones','Estudia las tres materias con ejemplos resueltos y práctica inmediata.','Abrir biblioteca'],
 ['site','3D','Practica Debe y Haber con 56 ejemplos en una obra interactiva.','Practicar asientos']
 ].map(([action,name,description,link],i)=>`<button class="portal" data-act="${action}">
 <span class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${symbols[i]}</svg></span>
 <span class="portalname">${name}</span><span class="desc">${description}</span><span class="jump">${link} <span>→</span></span></button>`).join('')}</div></div>`
}

export function siteView(state,save,view){
 const find=id=>document.getElementById(id)
 const progress=state.postings??={index:0,filter:-1,solved:[]}
 let filter=progress.filter,index=progress.index,scene=false
 const drafts=new Map()
 const cash=n=>n?'$'+fmt(n):'—'
 const subset=()=>journalCases.map((_,i)=>i).filter(i=>filter<0||journalCases[i].zone===filter)
 view(`<div id="construction">
 <div class="spread"><div><div class="eyebrow">Obra Mirador · Taller 3D</div><h1>Debe y Haber</h1></div>
 <div id="modes" class="row"><button data-post="table">Tabla</button><button data-post="scene">Ver en 3D</button></div></div>
 <div class="spread pager"><div class="row"><button data-post="prev">← Anterior</button><b id="position"></b><button class="primary" data-post="next">Siguiente →</button></div>
 <div class="row"><select aria-label="Filtrar por zona" id="area">${['Todas las zonas',...stations].map((n,i)=>`<option value="${i-1}">${n}</option>`).join('')}</select><select aria-label="Ir al ejemplo" id="goCase"></select></div></div>
 <section id="mission"></section><div id="scene" hidden>
 <div id="model" data-names="${stations.join('|')}"></div>
 <div class="spread controls"><small>Gira la maqueta o toca una zona para ver sus asientos.</small>
 <div class="row">${['left','right','out','in','reset'].map((v,i)=>`<button data-post="move" value="${v}" aria-label="${['Girar izquierda','Girar derecha','Alejar','Acercar','Centrar'][i]}">${['↶','↷','−','+','Centrar'][i]}</button>`).join('')}</div></div>
 <div id="zones" class="row"></div></div>

 <div id="tally"></div>
 <details><summary>¿Cómo elijo entre Debe y Haber?</summary><p>Primero identifica las cuentas que cambian. Después decide si cada una aumenta o disminuye.</p>
 <p><b class="debit">Debe</b> · Aumentan activos, costos y gastos. Disminuyen pasivos, patrimonio e ingresos.</p>
 <p><b class="credit">Haber</b> · Aumentan pasivos, patrimonio e ingresos. Disminuyen activos, costos y gastos. La depreciación acumulada aumenta al Haber porque corrige un activo.</p>
 <p>Comprueba que la suma del Debe coincida con la del Haber. Revisa también el sentido de cada movimiento. CP significa corto plazo y LP, largo plazo.</p></details>
 <small>Casos independientes en pesos chilenos. Se omiten impuestos y descuentos de remuneraciones para aislar cada asiento.</small></div>`,2)
 const root=find('construction')
 let model
 function chooseArea(i){
 filter=i
 index=subset()[0]
 render()
 }
 function answer(item){
 const sum=item.rows.reduce((s,r)=>s+r[1],0)
 return `<div class="scroll"><table class="journal"><thead><tr><th>Cuenta</th><th class="debit">Debe</th><th class="credit">Haber</th></tr></thead><tbody>
 ${item.rows.map(row=>`<tr><td>${row[0]}<small>${explainLine(row)}</small></td><td class="debit">${cash(row[1])}</td><td class="credit">${cash(row[2])}</td></tr>`).join('')}
 <tr><td>Total</td><td>${cash(sum)}</td><td>${cash(sum)}</td></tr></tbody></table></div>
 <aside><b>¿Por qué se registra así?</b><p>${item.why}</p></aside>`
 }
 function form(item){
 if(!drafts.has(index)){
 const required=item.rows.map(r=>r[0])
 const alternatives=shuffle([...new Set(journalCases.flatMap(x=>x.rows.map(r=>r[0])))].filter(n=>!required.includes(n)))
 drafts.set(index,{choices:[...required,...alternatives.slice(0,6)].sort(),input:item.rows.map(()=>['','','',''])})
 }
 const {choices,input}=drafts.get(index)
 return `<form id="posting">
 <small>Escribe o elige una cuenta, clasifícala y anota el monto en pesos en una sola columna. Puedes cambiar el orden de las filas.</small>
 <datalist id="suggestions">${choices.map(n=>`<option value="${n}"></option>`).join('')}</datalist>
 <table class="big-ledger"><thead><tr><th>Cuenta</th><th>Clasificación</th><th class="debit">DEBE</th><th class="credit">HABER</th></tr></thead>
 <tbody>${input.map((_,i)=>`<tr>
 <td><input aria-label="Cuenta ${i+1}" list="suggestions" autocomplete="off" placeholder="Nombre de cuenta" maxlength="90"></td>
 <td><select aria-label="Clasificación ${i+1}"><option value="">Elige la clase</option>${classes.map(c=>`<option>${c}</option>`).join('')}</select></td>
 ${['Debe','Haber'].map(l=>`<td><label><span>${l.toUpperCase()}</span><input aria-label="${l} ${i+1}" inputmode="numeric" placeholder="$ 0"></label></td>`).join('')}</tr>`).join('')}</tbody>
 <tfoot><tr><th colspan="2">Totales</th><td class="debit" id="debitSum"></td><td class="credit" id="creditSum"></td></tr></tfoot></table>
 <div class="spread"><div class="row"><button class="primary">Comprobar asiento</button><button type="button" data-post="show">Ver solución</button></div><small id="totals"></small></div>
 <p role="status" id="notice"></p></form>`
 }
 function bindForm(item){
 const form=find('posting')
 const draft=drafts.get(index)
 const fields=[...form.querySelectorAll('tbody tr')].map(row=>[...row.querySelectorAll('input,select')])
 fields.forEach((row,i)=>row.forEach((el,j)=>el.value=draft.input[i][j]))
 const read=()=>{
 draft.input=fields.map(row=>row.map(el=>el.value.trim()))
 const sums=[2,3].map((j,k)=>{
 const sum=draft.input.reduce((t,r)=>t+number(r[j]||'0'),0)
 find(k?'creditSum':'debitSum').textContent=Number.isFinite(sum)?'$'+fmt(sum):'—'
 return sum
 })
 const gap=Math.abs(sums[0]-sums[1])
 find('totals').textContent=!Number.isFinite(gap)?'Usa pesos enteros.':gap?'Diferencia $'+fmt(gap):sums[0]?'Totales iguales · Falta comprobar las cuentas':''
 find('notice').textContent=''
 }
 form.oninput=read;read()
 form.onsubmit=e=>{
 e.preventDefault();read()
 const error=postingError(item,draft.input)
 if(error){find('notice').className='bad';find('notice').textContent=error;return}
 if(!progress.solved.includes(index))progress.solved.push(index)
 render('✓ Asiento correcto')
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
 for(const b of find('modes').children)b.classList.toggle('chosen',(b.dataset.post==='scene')===scene)
 find('zones').innerHTML=stations.map((n,i)=>`<button data-post="zone" value="${i}" class="${item.zone===i?'chosen':''}">${i+1} · ${n}</button>`).join('')
 find('scene').hidden=!scene
 if(scene){
 model??=buildSite(find('model'),chooseArea)
 model.update(item.zone,item.title)
 }
 const show=!!message
 find('mission').innerHTML=`<div class="eyebrow">${stations[item.zone]} · ${item.rows.length===2?'Asiento simple':'Asiento compuesto'}</div>
 <h2>${item.title}</h2><p>${item.prompt}</p>
 ${message?'<b class="good">'+message+'</b>':''}
 ${scene?'<button class="primary" data-post="table">Completar en la tabla →</button>':show?answer(item):form(item)}
 <div class="row step-footer"><button data-post="prev" ${pos===0?'disabled':''}>← Anterior</button>${show&&!scene?'<button data-post="try">Intentar de nuevo</button>':''}<button data-post="next">${pos===ids.length-1?'Volver al primero ↻':'Siguiente →'}</button></div>`
 if(!show&&!scene)bindForm(item)
 find('tally').innerHTML=`<small>${progress.solved.length} de ${journalCases.length} asientos resueltos en práctica</small><progress max="${journalCases.length}" value="${progress.solved.length}"></progress>`
 }
 find('area').onchange=e=>chooseArea(+e.target.value)
 find('goCase').onchange=e=>{index=+e.target.value;render()}
 root.onclick=e=>{
 const b=e.target.closest('[data-post]')
 if(!b)return
 const act=b.dataset.post
 if(act==='move')return model.move(b.value)
 if(act==='zone')return chooseArea(+b.value)
 if(act==='table'||act==='scene')scene=act==='scene'
 if(act==='show')return render('Solución explicada')
 if(act==='try')drafts.delete(index)

 if(act==='next'||act==='prev'){
 const ids=subset()
 index=ids[(ids.indexOf(index)+(act==='next'?1:-1)+ids.length)%ids.length]
 }
 render()
 if(!b.isConnected||act==='table'||act==='scene')find(scene?'scene':'mission').scrollIntoView({block:'nearest'})
 }
 render()
 return ()=>model?.dispose()
}
