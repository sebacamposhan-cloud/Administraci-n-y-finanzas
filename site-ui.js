import {stations,project,balances,wear} from './simulation.js'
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
 ['site','3D','Explora una obra y registra las operaciones de tu constructora.','Entrar a la obra']
 ].map(([action,name,description,link],i)=>`<button class="portal" data-act="${action}">
 <span class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${symbols[i]}</svg></span>
 <span class="portalname">${name}</span><span class="desc">${description}</span><span class="jump">${link} <span>→</span></span></button>`).join('')}</div></div>`
}
const money=n=>n.toLocaleString('es-CL',{maximumFractionDigits:2})
export function siteView(state,save,view){
 const buttons=(items,action,current)=>items.map((x,i)=>`<button data-site="${action}" value="${i}" aria-pressed="${i===current}" class="${i===current?'chosen':''}">${x}</button>`).join('')
 const modes=['Explorar','Práctica guiada','Desafío']
 view(`<div id="construction">
 <div class="spread"><div><div class="eyebrow">Laboratorio 3D · Constructora</div><h1>Obra Mirador</h1></div>
 <div class="row" id="modes"></div></div>
 <div class="sitegrid"><div><div id="model" data-names="${stations.map(s=>s[0]).join('|')}"></div>
 <div class="spread controls"><small>Arrastra para girar · Toca un objeto</small><div class="row">${['left','right','out','in','reset'].map((x,i)=>`<button data-site="move" value="${x}" aria-label="${['Girar izquierda','Girar derecha','Alejar','Acercar','Restablecer'][i]}">${['↶','↷','−','+','Centrar'][i]}</button>`).join('')}</div></div>
 <div class="row" id="zones"></div></div>
 <section id="mission"></section></div>
 <div id="reports"></div>
 <small>Modelo en millones de pesos chilenos. Terreno, grúa e instalaciones de contexto quedan fuera del caso. Importes sin IVA. El préstamo y la deuda con proveedores siguen pendientes al cierre según el supuesto del ejercicio. No se modelan intereses ni recargos. El progreso de la obra es independiente de los test.</small></div>`,2)
 const find=id=>document.getElementById(id)
 const root=find('construction')
 const labState=state.site??={mode:0,learned:0,solved:0,factor:2,points:0}
 let mode=labState.mode,zone=1,year=1,preview=5,feedback='',review=false
 const model=buildSite(find('model'),i=>{zone=i;renderZone()})
 function phase(){return mode===0?preview:mode===1?labState.learned:labState.solved}
 function mult(){return mode===2?labState.factor:1}
 function renderZone(){
 find('zones').innerHTML=buttons(stations.map((s,i)=>(i+1)+' · '+s[0]),'zone',zone)
 model.update(phase(),zone)
 if(mode!==0){
 find('zoneNote').textContent=stations[zone][0]+(mode===1?' · '+stations[zone][1]:' · Observa el objeto y vuelve a la operación en curso.')
 return
 }
 
 const steps=project()
 const results=balances(preview)
 const accounts=results.amounts
 const snapshot=[
 'Banco disponible · '+money(accounts.Banco),
 preview<2?'El equipo aún no se compra.':'Valor libro en la obra · '+money(accounts.Maquinaria+(accounts['Depreciación acumulada']||0)),
 'Inventario · '+money(accounts.Materiales||0)+' en '+(preview<3?0:preview===3?8:3)+' lotes',
 'Obra en curso · '+money(accounts['Obra en curso']||0),
 'Trabajo directo incorporado · '+(preview>=5?10:0),
 'Anticipo pendiente · '+money(-accounts['Anticipo de cliente']||0),
 'Resultado acumulado · '+money(results.net)
 ]
 
 find('mission').innerHTML=`<div class="eyebrow">Estación 0${zone+1}</div><h2>${stations[zone][0]}</h2><p>${stations[zone][1]}</p><p class="good">${snapshot[zone]} · MM CLP</p>
 ${zone===1?`<aside><label>Depreciación lineal · Año <b id="yr">${year}</b><input type="range" min="0" max="5" value="${year}" id="years"></label>
 <div id="depr"></div><small>Ejemplo independiente del diario. Costo 60, residual 10, vida útil 5 años. (60 − 10) ÷ 5 = 10 al año.</small></aside>`:''}
 <label>Momento de la obra<select id="stage">${['Capital inicial',...steps.map(e=>e.title)].map((s,i)=>`<option value="${i}" ${i===preview?'selected':''}>${i}. ${s}</option>`).join('')}</select></label>
 <div class="row item"><button data-site="prev" ${!preview?'disabled':''}>Anterior</button><button data-site="next" ${preview===steps.length?'disabled':''}>Siguiente →</button></div>
 <p>${preview?steps[preview-1].why:'Los socios aportan 100 al banco a cambio de capital.'}</p>
 <button data-site="mode" value="1" class="primary">Practicar operaciones →</button>`
 if(zone===1){
 const refresh=()=>{
 year=+find('years').value
 const a=wear(year)
 find('yr').textContent=year
 find('depr').innerHTML=`<b>Valor libro · ${a.book} MM</b><progress max="60" value="${a.book}"></progress><p>Cuota del año ${a.charge} · Acumulada ${a.total}</p>`
 }
 find('years').oninput=refresh;refresh()
 }
 find('stage').onchange=e=>{preview=+e.target.value;render()}
 }
 const report=(name,items)=>`<section><h3>${name}</h3>${items.map(([key,n])=>`<div class="spread item"><span>${key}</span><b>${money(n)}</b></div>`).join('')}</section>`
 function journalTable(e){
 return `<div class="scroll"><table><thead><tr><th>Cuenta</th><th>Debe</th><th>Haber</th></tr></thead><tbody>${e.rows.map(([key,n])=>`<tr><td>${key}</td><td>${n>0?money(n):'—'}</td><td>${n<0?money(-n):'—'}</td></tr>`).join('')}</tbody></table></div>`
 }
 function reports(){
 const n=phase(),b=balances(n,mult()),a=b.amounts,events=project(mult()).slice(0,n)
 const hidden=mode===2&&!review
 const intro={title:'Aporte de socios',rows:[['Banco',100*mult()],['Capital',-100*mult()]]}
 const latest=events.at(-1)||intro
 find('reports').innerHTML=hidden?'<aside>El diario y los estados se revelan al entregar el desafío.</aside>':`
 <div class="spread"><h2>Estado de la obra</h2><small>Importes en millones de CLP · Paso ${n}/11</small></div>
 <aside><b class="good">Activo ${money(b.assets)} = Pasivo ${money(b.liabilities)} + Patrimonio ${money(b.equity)}</b><p>${n>=3?(n>=4?'3':'8'):'0'} lotes en bodega · ${n===7?'Venta en proceso de registro. Falta traspasar el costo.':n<11?'Saldos parciales antes del cierre.':'Cierre del ejercicio.'}</p></aside>
 <section><h3>Último asiento · ${latest.title}</h3>${journalTable(latest)}</section>
 <div class="trio">
 ${report('Balance',[['Banco',a.Banco],['Materiales',a.Materiales||0],['Obra en curso',a['Obra en curso']||0],['Equipo neto',(a.Maquinaria||0)+(a['Depreciación acumulada']||0)],['Activo total',b.assets],['Préstamo',-a['Préstamo CP']||0],['Proveedores',-a.Proveedores||0],['Anticipo',-a['Anticipo de cliente']||0],['IDPC pendiente',b.tax],['Patrimonio',b.equity]])}
 ${report('Resultados',[['Ventas',b.sales],['− Costo vendido',b.cost],['Utilidad bruta',b.gross],['− Administración',b.admin],['Antes de impuesto',b.before],['− Impuesto registrado',b.tax],['Resultado',b.net]])}
 ${report('Renta e impuesto',[['Resultado previo',b.before],['+ Agregado',b.base-b.before],['Base estimada',b.base],['IDPC estimado al 25%',Math.max(0,b.base)*.25],['IDPC registrado',b.tax]])}</div>
 <details><summary>Libro diario completo</summary>${[intro,...events].map((e,i)=>`<b>${i} · ${e.title}</b>${journalTable(e)}`).join('')}</details>`
 }
 function render(){
 const n=phase(),steps=project(mult()),current=steps[n]
 find('modes').innerHTML=buttons(modes,'mode',mode)
 if(mode){
 const opts=[...new Set(steps.flatMap(s=>[s.dr,s.cr]))].sort()
 const split=current?.rows.length===3?current.rows[1]:null
 const field=(id,label)=>`<label>${label}<select id="${id}" required><option value="">Elige cuentas</option>${opts.map(v=>`<option>${v}</option>`).join('')}</select></label>`
 find('mission').innerHTML=`<small id="zoneNote"></small><progress max="11" value="${n}"></progress>${current?`
 <div class="eyebrow">Operación ${n+1}/11 · Millones de CLP</div><h2>${current.title}</h2><p>${current.prompt}</p>
 <form id="posting">${field('debit','Debe')}${field('credit','Haber')}
 <label>Total de cada columna en millones<input required id="amount3d" inputmode="decimal" placeholder="Ej. 12,5"></label>
 ${split?`<label>Desglose · ${n===1?'pago inicial':'anticipo aplicado'}<input required id="portion" inputmode="decimal"></label>`:''}
 <button class="primary">${mode===1?'Comprobar y registrar':'Registrar respuesta →'}</button></form>
 <div role="status" id="notice">${feedback}</div>
 ${mode===1?`<details><summary>Ver pista</summary>${current.why}</details>`:''}`:
 mode===2&&!review?`<h2>Cierra el ejercicio</h2><p>Reconstruye los estados sin consultar el diario. Cifras en millones de CLP.</p>
 <details><summary>Consultar enunciados</summary>${steps.map(e=>'<p>'+e.prompt+'</p>').join('')}</details>
 <form id="closeCase">${['Activo total','Pasivo total','Patrimonio','Utilidad neta','RLI','IDPC'].map(t=>`<label>${t}<input required inputmode="decimal"></label>`).join('')}<button class="primary">Entregar desafío</button></form>`:
 `<h2>Ejercicio terminado</h2><p>${mode===1?'Completaste los once asientos. Revisa los estados y prueba otro caso sin ayudas.':labState.points+' / 17 respuestas correctas. Revisa las correcciones y el diario.'}</p>
 ${mode===2?labState.results.map((ok,i)=>`<p class="${ok?'good':'bad'}">${ok?'✓':'×'} ${steps[i]?.title||['Activo','Pasivo','Patrimonio','Utilidad neta','RLI','IDPC'][i-11]}</p>`).join(''):''}
 <button data-site="again">Nuevo caso</button> ${mode===1?'<button class="primary" data-site="mode" value="2">Intentar desafío</button>':''}`}`
 if(review&&mode===2){
 const b=balances(11,mult())
 const amounts=[b.assets,b.liabilities,b.equity,b.net,b.base,b.tax]
 find('mission').querySelectorAll('p.bad').forEach(el=>{
 const i=[...find('mission').querySelectorAll('p.good,p.bad')].indexOf(el)
 const note=document.createElement('small')
 note.textContent='Tu respuesta · '+(labState.responses?.[i]||'Sin registro')+' / '+(steps[i]?steps[i].why:'Solución · '+money(amounts[i-11]))
 el.append(document.createElement('br'),note)
 })
 }
 if(current){
 zone=current.site
 find('posting').onsubmit=e=>{
 e.preventDefault()
 const amount=current.rows.reduce((sum,[,n])=>sum+Math.max(0,n),0)
 const correct=find('debit').value===current.dr&&find('credit').value===current.cr&&parse(find('amount3d').value)===amount&&(!split||parse(find('portion').value)===Math.abs(split[1]))
 if(mode===1){
 if(!correct){
 find('notice').textContent=(find('debit').value!==current.dr?'Revisa el Debe. ':find('credit').value!==current.cr?'Revisa el Haber. ':'Revisa los importes. ')+current.why
 return
 }
 labState.learned++;feedback='✓ '+current.why
 }else{
 labState.results??=[];labState.results[n]=correct
 labState.responses??=[]
 labState.responses[n]=[find('debit').value,find('credit').value,find('amount3d').value,find('portion')?.value].filter(Boolean).join(' · ')
 labState.solved++
 }
 save();render()
 }
 }else if(find('closeCase')){
 find('closeCase').onsubmit=e=>{
 e.preventDefault()
 const b=balances(11,mult())
 const expected=[b.assets,b.liabilities,b.equity,b.net,b.base,b.tax]
 labState.results=labState.results.slice(0,11).concat([...e.target.querySelectorAll('input')].map((el,i)=>parse(el.value)===expected[i]))
 labState.responses=(labState.responses||[]).slice(0,11).concat([...e.target.querySelectorAll('input')].map(el=>el.value))
 labState.points=labState.results.filter(Boolean).length
 review=true;save();render()
 }
 }
 }
 renderZone();reports()
 }
 function parse(v){return /^\d+([.,]\d+)?$/.test(v.trim())?Number(v.trim().replace(',','.')):NaN}
 root.onclick=e=>{
 const b=e.target.closest('[data-site]')
 if(!b)return
 const action=b.dataset.site
 if(action==='move')return model.move(b.value)
 if(action==='zone'){zone=+b.value;renderZone();return}
 if(action==='mode'){mode=labState.mode=+b.value;feedback='';review=mode===2&&labState.results?.length===17;save()}
 if(action==='again'){
 if(mode===1)labState.learned=0
 else{labState.solved=0;labState.factor=labState.factor%4+1;labState.results=[];labState.responses=[];review=false}
 feedback='';save()
 }
 if(action==='prev'||action==='next')preview+=action==='prev'?-1:1
 render()
 }
 review=mode===2&&labState.results?.length===17
 render()
 return ()=>model.dispose()
}
