import {mountGlossary} from './glossary.js'
import {units,unitFor} from './short-lessons.js'
import {practiceBank,paths,pathProgress,stageName,stageQuestions} from './paths.js'
import {explainResponse} from './feedback.js'
import {journalCases} from './simulation.js'
import {portalCards,siteView,symbols} from './site-ui.js'
import {formulas,examples} from './formulas.js'
import {course,chapter,journal,sheet,checks,categoryPractice} from './course.js'
import {bank,reserve,topics,types,levels,calc,shuffle,integrated,worksheet} from './bank.js'
import {answerState,account,accounts,entries,situations,classification,classes,fmt,check} from './ledger.js'
import {lessons} from './material.js'
import {recoverAttempt,latestAttempts,matchesHistory,retryQuestions,cells,cell,route,minutes,quota,percent,select,finish,grade,mastery,due} from './engine.js'

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(a,s,c='',disabled=false)=>`<button data-act="${esc(a)}" class="${c}" ${disabled?'disabled':''}>${s}</button>`
const tag=s=>`<span class="tag">${s}</span>`
const box=(s,b,open=false)=>`<details ${open?'open':''}><summary>${s}</summary>${b}</details>`
const cap=s=>`<div class="eyebrow">${s}</div>`
const table=(heads,rows)=>`<div class="scroll"><table class="matrix"><thead><tr>${heads.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const matrix=fn=>table(['Materia',...types],['Impuesto','Cuentas','Balance'].map((s,m)=>[s,...types.map((_,i)=>fn(m*3+i))]))
const options=(values,v)=>values.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')
const list=(a,fn)=>a.map(fn).join('')
const pct=rows=>rows.length?Math.round(percent(rows))+'%':'—'
const duration=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')
let db=await new Promise((resolve,reject)=>{
 const req=indexedDB.open('obra-ayf',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('progress')
 req.onsuccess=()=>resolve(req.result)
 req.onerror=()=>reject(req.error)
}).catch(()=>null)
const fresh=()=>({version:1,history:[],results:[],read:[],practice:0,cut:60,seen:[]})
let state=!db?fresh():await new Promise(resolve=>{let req=db.transaction('progress').objectStore('progress').get('data');req.onsuccess=()=>resolve(req.result||fresh());req.onerror=()=>resolve(null)}).catch(()=>null)
if(!state){db=null;state=fresh()}
function save(){
 if(!db)return
 const failed=()=>{
 if(!db)return
 db=null
 alert('El navegador no pudo guardar los cambios. Exporta tu respaldo antes de cerrar.')
 }
 try{
 const tx=db.transaction('progress','readwrite')
 tx.objectStore('progress').put(state,'data')
 tx.onabort=failed
 }catch{failed()}
}
let activeUnit=0,lab,lesson=0,guide=0,filters=[],practiceMode='all'
const rows=()=>state.history
const byCell=i=>rows().filter(r=>cell(r)===i)
const progressByTopic=()=>pathProgress(state.results)
const examReady=()=>progressByTopic().every(count=>count===9)
const testName=r=>r.review?'Repaso':r.stage==null?title(r.level):stageName(r.stage)
const title=n=>route[n]||'Test personalizado'
let refreshTerms
function view(html,learn=false){
 refreshTerms=null
 $('#backCards').hidden=learn===-1||!!state.run
 $('[data-act="portal"]').disabled=!!state.run
 $('main').oninput=null
 $('main').innerHTML=(db?'':'<aside>Almacenamiento deshabilitado. El avance se perderá al cerrar. Exporta un respaldo.</aside>')+html
 all('nav button').forEach((b,i)=>{b.disabled=!!state.run;b.classList.toggle('current',i===+learn)})
 scrollTo(0,0)
}
const practiceById=new Map(practiceBank.map(q=>[q.id,q]))
function pending(){
 const map=latestAttempts(rows())
 return [...map.values()].filter(r=>due(r)&&practiceById.has(r.id)).sort((a,b)=>a.ok-b.ok||a.at-b.at)
}
function readiness(){
 const v=cells.map(i=>mastery(byCell(i)))
 if(v.includes(null))return 'Evidencia insuficiente'
 const avg=v.reduce((x,y)=>x+y)/9
 const finals=state.results.filter(r=>r.level===5).slice(-2)
 if(avg<60||Math.min(...v)<50)return 'Insuficiente'
 if(avg<75||Math.min(...v)<65)return 'En desarrollo'
 if(avg<85||!finals.at(-1)?.pass||Math.min(...v)<75)return 'Adecuada'
 return avg>=93&&finals.length===2&&finals.every(r=>r.pass)&&finals[1].at-finals[0].at>=86400000&&finals[0].score+finals[1].score>=186?'Muy sólida':'Sólida'
}
function pathCard(name,m,count){
 const next=m*9+count
 const stages=['Definiciones básicas','Relaciones entre conceptos','Análisis y fórmulas','Situaciones simples','Decisiones contables','Casos combinados','Operaciones básicas','Cálculos y registros','Problemas de varios pasos']
 return `<section class="path-card">
 ${cap('Materia 0'+(m+1)+' · '+count+' de 9 niveles')}
 <h2>${name}</h2><progress max="9" value="${count}"></progress>
 ${count===9?'<b class="good">✓ Materia completada</b>':`<b>${stageName(next)}</b><small>${stages[count]}</small>${btn('stage:'+next,count?'Continuar →':'Comenzar →','primary')}`}
 ${box('Ver los 9 niveles',list(stages,(label,j)=>`<div class="item"><b>${stageName(m*9+j)}</b><br><small>${label}</small><br>${j>count?'<small>Bloqueado</small>':btn('stage:'+(m*9+j),j<count?'✓ Repetir':'Iniciar →')}</div>`))}
 </section>`
}
function home(){
 const first=!state.results.length,todo=pending(),progress=progressByTopic()
 const passed=progress.reduce((a,b)=>a+b,0)
 const scores=state.results.slice().reverse()
 view(`${cap('Administración y Finanzas / Entrenamiento')}
 <div class="spread"><h1>Rutas por materia</h1>${tag(passed+' / 27 niveles')}</div>
 <p>Elige por dónde empezar. Cada materia tiene 3 niveles de teoría, 3 de aplicación y 3 de ejercicios. Avanza con 9 de 10 aciertos, sin límite de tiempo.</p>
 <div class="trio paths">${list(topics,(name,m)=>pathCard(name,m,progress[m]))}</div>
 <section><h2>Exámenes generales</h2>
 ${examReady()?'<p>Necesitas 90 % global en Dominio integral o 85 % en el simulacro, y al menos 80 % por materia y tipo de pregunta.</p>':'<p>Completa los 9 niveles de cada materia para desbloquear ambos exámenes.</p>'}
 ${list([4,5],k=>`<div class="spread item"><b>${title(k)}</b><small>45 preguntas · 120 min</small>${btn('start:'+k,examReady()?'Iniciar →':'Bloqueado','',!examReady())}</div>`)}
 </section>
 <div class="grid">
 <section>${cap('Práctica libre')}<h2>Test personalizado</h2><p>Combina materias, tipos de pregunta y dificultad. Esta práctica no desbloquea niveles.</p>
 ${btn('custom','Configurar test &nbsp; →')} ${btn('formulaTest','Solo fórmulas')}</section>
 <section><h2>${first?'Cómo revisar tus respuestas':'Último test'}</h2>
 ${first?'<p>Al finalizar verás tus errores explicados pregunta por pregunta.</p>':`
 <h3>${scopeOf(scores[0])}</h3>
 <p>${scores[0].rows.filter(x=>x.ok).length} de ${scores[0].rows.length} correctas · ${new Date(scores[0].at).toLocaleString('es-CL')}</p>
 <div class="row">${btn('result:'+(scores.length-1),'Ver corrección','primary')}</div>`}</section></div>
 ${todo.length?`<aside class="spread"><div><b>Repaso pendiente · ${todo.length}</b><br><small>${esc([...new Set(todo.map(r=>topics[r.m]))].join(' · '))}</small></div>${btn('review','Practicar '+Math.min(12,todo.length)+' ahora')}</aside>`:''}
 ${scores.length?box('Historial de evaluaciones · '+scores.length,list(scores,(r,i)=>`<div class="spread item"><span>${scopeOf(r)} · ${new Date(r.at).toLocaleString('es-CL')} · ${Math.round(r.score)}%</span>${btn('result:'+(scores.length-i-1),'Revisar')}</div>`)):''}
 ${box('Respaldo y escala de notas',`<p>El avance queda en este navegador. Exporta para cambiar de dispositivo. Importar sustituye el historial local.</p><div class="row">${btn('export','Exportar progreso')}<label>Importar respaldo<input id="file" type="file" accept=".json"></label><label>Exigencia para nota 4,0 (%)<input id="cut" type="number" min="1" max="99" value="${state.cut}"></label></div>`)}`)
 $('#cut').onchange=e=>{state.cut=Math.max(1,Math.min(99,Math.round(+e.target.value||60)));save();home()}
 $('#file').onchange=restore
}
function custom(){
 view(`${btn('home','← Test')}<h1>Test personalizado</h1><section><label class="row"><input id="formulaOnly" type="checkbox"> Solo fórmulas</label><p>Teoría para recordar la expresión, aplicación para elegirla y ejercicios para calcular sin alternativas.</p><h2>Distribución</h2><p>Define la cantidad por celda. Debajo verás cuántas preguntas hay disponibles con los filtros actuales.</p>
 ${matrix(i=>`<input aria-label="${topics[Math.floor(i/3)]} ${types[i%3]}" class="qty" type="number" min="0" value="2"><br><small class="available"></small>`)}
 <div class="row">${btn('general','General · 18')}${btn('clear','Poner en cero')}</div></section>
 <section><div class="row">${list([['Dificultad',...levels],['Origen','Adaptación','Original'],['Historial','Sin responder','Con errores'],['Subtema',...new Set(bank.map(q=>q.f))],['Selección','Aleatoria']],([s,...values])=>`<label>${s}<select class="filter">${options([s==='Selección'?'Inteligente':'Todos',...values])}</select></label>`)}
 <label>Minutos (0 = libre)<input type="number" id="limit" min="0" value="0"></label></div></section><div class="spread"><b id="total"></b>${btn('go','Comenzar test →','primary')}</div>`)
 $('main').oninput=update
 update()
}
function update(event){
 if(!$('#total'))return
 const [d,o,h,f]=all('.filter').map(x=>x.value)
 const latest=latestAttempts(rows())
 filters=practiceBank.filter(q=>(!$('#formulaOnly').checked||q.formula!=null)&&(d==='Todos'||levels[q.d]===d)&&(o==='Todos'||q.origin===o)&&(f==='Todos'||q.f===f)&&matchesHistory(latest.get(q.id),h))
 let invalid=false,sum=0
 all('.qty').forEach((x,i)=>{
 const max=filters.filter(q=>cell(q)===i).length
 x.max=max
 if(event?.target.matches('.filter,#formulaOnly')&&+x.value>max)x.value=max
 const bad=!x.validity.valid||+x.value>max
 invalid||=bad
 sum+=+x.value
 all('.available')[i].textContent='de '+max
 all('.available')[i].className='available '+(bad?'bad':'')
 })
 $('#total').textContent=invalid?'Revisa la disponibilidad':sum+' preguntas'
 $('[data-act="go"]').disabled=invalid||!sum||!$('#limit').validity.valid
}
function start(level,list,min,stage=null,review=false){
 const start=Date.now()
 state.run={list,level,stage,review,start,end:min?start+min*60000:null,answers:[],conf:[],i:0,cut:state.cut}
 state.seen=[...new Set([...state.seen,...list.map(q=>q.id)])]
 save();question()
}
function answerUI(q,x,g=0){
 if(x==='?')x=undefined
 if(q.opts)return list(q.opts,(o,i)=>btn('pick:'+i,esc(o),'answer '+(x===o?'chosen':'')))
 if(q.fields)return table(['Partida','Monto'],q.fields.map((n,i)=>[n,`<input class="field" aria-label="${n}" inputmode="numeric" value="${esc(x?.[i])}">`]))
 if(Array.isArray(q.v)){
 return '<datalist id="catalog">'+options(q.v.map(([name])=>name).sort())+'</datalist><small>Usa las cuentas del catálogo. Deja en blanco la columna sin movimiento. CP = corto plazo, LP = largo plazo.</small>'+table(['Cuenta','Clase','Debe','Haber'],q.v.map(([n,d,h],i)=>{
 const r=x?.[i]||[]
 return [`<input style="width:210px" list="catalog" aria-label="Cuenta ${i+1}" value="${esc(r[0]??(g?n:''))}">`,`<select aria-label="Clase ${i+1}">${options(['',...classes],r[1]||(g>1?classes[account(n).k]:''))}</select>`,...[d,h].map((a,j)=>`<input aria-label="${j?'Haber':'Debe'} ${i+1}" inputmode="numeric" value="${esc(r[j+2]??'')}">`)]
 }))
 }
 return `<label>Resultado en pesos enteros<input id="amount" inputmode="text" placeholder="Ej. 1.200.000 o -50.000" value="${esc(x==='?'?'':x)}"></label>`
}
function bind(container,fn){
 const el=$(container)
 el.oninput=()=>fn(el.querySelector('#amount')?.value??(el.querySelector('.field')?[...el.querySelectorAll('.field')].map(x=>x.value):[...el.querySelectorAll('tbody tr')].map(r=>[...r.querySelectorAll('input,select')].map(x=>x.value))))
}
function registered(q,x){
 const status=answerState(q,x)
 return status==='answered'||status==='skip'
}
const answeredCount=r=>r.list.filter((q,i)=>registered(q,r.answers[i])).length
function question(){
 const r=state.run,{list:qs,i,answers}=r,q=qs[i]
 const done=answeredCount(r)
 view(`<div class="read"><div class="spread">${cap(testName(r))}<span class="clock"></span></div>
 <div class="spread"><b>Pregunta ${i+1} de ${qs.length}</b><small>${done} registradas · ${qs.length-done} pendientes</small></div>
 <progress value="${done}" max="${qs.length}"></progress>
 <section>${cap(topics[q.m]+' / '+types[q.t])}<h2 class="copy">${esc(q.p)}</h2><div id="response">${answerUI(q,answers[i])}</div>
 <div class="row item">${btn('skip','No sé',answers[i]==='?'?'chosen':'')}${r.level<1?`<label>Seguridad opcional<select id="conf">${options(['Sin indicar','Seguro','Con dudas','Adiviné'],r.conf[i])}</select></label>`:''}</div></section>
 <div class="spread">${btn('move:-1','← Anterior','',!i)}${btn('submit','Finalizar')}${btn('move:1','Siguiente →','primary',i===qs.length-1)}</div>
 <div class="item">${box('Ir a pregunta',`<div class="row">${list(qs,(_,j)=>btn('jump:'+j,j+1,registered(qs[j],answers[j])?'chosen':''))}</div>`)}</div></div>`)
 bind('#response',x=>{if(r.end&&Date.now()>=r.end)return submit(); answers[i]=x;save()
 $('[data-act="skip"]').classList.remove('chosen')
 $('[data-act="jump:'+i+'"]').classList.toggle('chosen',registered(q,x))
 const n=answeredCount(r)
 $('progress').value=n;$('.read .spread small').textContent=n+' registradas · '+(qs.length-n)+' pendientes'})
 if($('#conf'))$('#conf').onchange=e=>{r.conf[i]=e.target.value;save()}
 tick()
}
function tick(){
 const r=state.run
 if(!r)return
 if(r.end&&Date.now()>=r.end){submit();return}
 if($('.clock'))$('.clock').textContent=r.end?duration(r.end-Date.now()+999):'Sin límite'
}
function submit(){
 const r=state.run
 const result=finish(r,rows(),Math.min(Date.now(),r.end||Infinity))
 state.history.push(...result.rows)
 state.results.push(result)
 result.readiness=readiness()
 delete state.run;save();showResult(result)
}
function showValue(q,x){
 if(x==='?')return 'No sé'
 if(answerState(q,x)==='blank')return 'Sin responder'
 const amount=n=>typeof n==='number'?fmt(n):esc(n||'—')
 if(q.fields)return table(['Partida','Monto'],q.fields.map((s,i)=>[esc(s),amount(x[i])]))
 if(Array.isArray(x))return table(['Cuenta','Clase','Debe','Haber'],x.map(row=>{
 const [name,kind,d,h]=x===q.v?[row[0],classes[account(row[0]).k],row[1],row[2]]:row
 return [esc(name||'—'),esc(kind||'—'),amount(d),amount(h)]
 }))
 return amount(x)
}
function scopeOf(r){
 if(r.stage!=null)return topics[r.rows[0].m]+' / '+stageName(r.stage)
 const labels=(key,names)=>names.filter((_,i)=>r.rows.some(row=>row[key]===i)).join(' · ')
 return labels('m',topics)+' / '+labels('t',types)
}
function reviewItem(r,i){
 const q=r.list[i],row=r.rows[i]
 const status=row.ok?'Correcta':row.skip?'No sé':row.blank?'Sin responder':row.partial?'Incompleta':'Incorrecta'
 return `<section class="correction" id="correction-${i}">
 ${cap('Pregunta '+(i+1)+' · '+status)}
 <h3 class="copy">${esc(q.p)}</h3>
 ${row.ok?'':`<div class="copy"><b>Tu respuesta</b><br>${showValue(q,r.answers[i])}</div>`}
 <div class="good copy"><b>Respuesta correcta</b><br>${showValue(q,q.v)}</div>
 ${explanation(q,r.answers[i],row.ok)}
 ${btn('study:'+state.results.indexOf(r)+'-'+i,'Repasar la lección')}
 </section>`
}
function showResult(r){
 const indices=r.rows.map((_,i)=>i)
 const errors=indices.filter(i=>!r.rows[i].ok)
 const correct=indices.filter(i=>r.rows[i].ok)
 const partial=r.rows.filter(x=>x.partial).length,blank=r.rows.filter(x=>x.blank).length,skip=r.rows.filter(x=>x.skip).length
 view(`${btn('home','← Test')}<div class="read">${cap(testName(r))}
 <h1>${r.level>0||r.stage!=null?r.pass?'Aprobado':'Sigue practicando':'Resultados'}</h1>
 <h2>${scopeOf(r)}</h2>
 <section><div class="spread"><b class="big">${correct.length} / ${indices.length} · ${r.score.toFixed(1)}%</b><b>Nota ${grade(r.score,r.cut)} · ${duration(r.at-r.start)}</b></div>
 <p>${errors.length-blank-skip-partial} incorrectas ${partial?'· '+partial+' incompletas':''} · ${skip} «No sé» · ${blank} sin responder</p></section>
 ${r.stage==null?'':`<aside class="spread"><b>${!r.pass?'Necesitas 9 aciertos para avanzar.':r.stage%9!==8?'Siguiente · '+stageName(r.stage+1):examReady()?'¡Exámenes generales disponibles!':'¡Materia completada!'}</b>
 ${!r.pass?btn('stage:'+r.stage,'Reintentar'):r.stage%9!==8?btn('stage:'+(r.stage+1),'Siguiente nivel →','primary'):btn('home','Ver rutas →','primary')}</aside>`}
 ${errors.length?btn('retry:'+state.results.indexOf(r),'Practicar mis errores · '+errors.length,'primary')+'<small> Solo las preguntas pendientes o falladas de este test. El repaso no desbloquea niveles.</small><h2>Preguntas para revisar</h2>'+list(errors,i=>reviewItem(r,i)):'<h2 class="good">¡Todas correctas!</h2>'}
 ${correct.length?box('Ver respuestas correctas · '+correct.length,list(correct,i=>reviewItem(r,i))):''}
 <div class="row">${btn('custom','Configurar otro test','primary')}${btn('home','Volver a Test')}</div></div>`)
 const review=$('main .read')
 refreshTerms=mountGlossary(review,()=>review.innerText)
 review.addEventListener('toggle',refreshTerms,true)
}
function explanation(q,x,ok){
 const info=explainResponse(q,x)

 const part=(title,text)=>text?`<p class="copy"><b>${title}</b><br>${esc(text)}</p>`:''
 const error=!ok&&['answered','partial'].includes(answerState(q,x))?info.mistake:''
 return `<aside class="reasoning">
 ${part('¿Dónde está el error?',error)}
 ${part('El concepto',info.concept)}
 ${part(q.t===0?'Por qué':'Cómo se resuelve',info.method)}
 ${part('Ejemplo',info.example)}
 ${part('Para recordar',info.rule)}

 </aside>`
}
function solution(q,x,ok){
 return `<div class="good copy"><b>Respuesta correcta</b><br>${showValue(q,q.v)}</div>${explanation(q,x,ok)}`
}
function learn(){
 view(`${cap('Biblioteca / 03 materias')}<h1>Lecciones</h1><p>12 lecciones cortas por materia. Elige una para comenzar o retoma donde quedaste.</p>
 <div class="trio">${list(topics,(t,m)=>`<section>${cap('0'+(m+1))}<h2>${t}</h2><p>${['Base imponible, ajustes, tasas y depreciación tributaria.','Diccionario, clasificación y laboratorio de asientos.','Balance clasificado, cierre y estados conectados.'][m]}</p>
 <small>${units[m].filter(l=>state.read.includes(l.id)).length}/12 lecturas · ${pct(rows().filter(r=>r.m===m))} en test</small><div class="item">${btn('lesson:'+m,'Abrir lección →','primary')}</div></section>`)}</div>
 <aside>Los casos tributarios usan tasas indicadas como supuestos. La normativa vigente y las referencias externas del banco previo están pendientes de verificación.</aside>`,true)
}
function categoryExercise(){
 return `<aside><h3>Una obra, cuatro situaciones</h3>
 <p>Clasifica lo que recibe cada persona o empresa. Puedes volver a intentarlo.</p>
 ${list(categoryPractice,([prompt],i)=>`<div class="item"><p>${prompt}</p>
 <div class="row">${list(['Primera categoría','Segunda categoría','No constituye renta'],(label,j)=>btn('category:'+i+'-'+j,label))}</div>
 <div role="status"></div></div>`)}</aside>`
}
function reading(body){
 return body.split('\n\n').map(block=>{
  if(/^\*\*[^*]+\*\*$/.test(block))return '<h3>'+esc(block.slice(2,-2))+'</h3>'
  return '<p class="copy">'+esc(block).replace(/\*\*(.*?)\*\*/g,'<b>$1</b>')+'</p>'
 }).join('')
}
function cards(section){
 return list(formulas.filter(x=>x.section===section),x=>`<div class="formula">
 ${cap('Fórmula clave')}
 <h3>${esc(x.name)} = ${esc(x.rule)}</h3>
 <p>${esc(x.condition)}</p>
 <b>Despeje</b><p>${esc(x.inverse)}</p>
 <b>Ejemplo</b><p>${esc(examples[x.id])}</p>
 <small>${esc(x.tip)}</small>
 </div>`)
}
function lessonGuide(i){
 const [heading,,body]=course[i]
 const example=i===8?table(['Operación','Debe','Haber'],journal):
 i===13?table(['Cuenta','Débitos','Créditos','Deudor','Acreedor','Activo','Pasivo','Pérdidas','Ganancias'],sheet):''
 const count=bank.filter(q=>chapter(q)===i).length
 return `<aside>${cap('Cómo resolver · '+count+' preguntas de práctica')}<h3>${heading}</h3><p class="copy">${esc(body)}</p>${example}</aside>${box('Comprueba tu razonamiento · '+checks[i][0],checks[i][1])}`
}
function lessonParagraphs(text){
 return list(text.split('~'),paragraph=>{
 const html=esc(paragraph).replace(/^¿Por qué se usa la RLI\?/, '<strong>$&</strong>').replace(/^(Ingresos|Costo de ventas|Gastos)\./,'<strong>$1.</strong>')
 if(/^(Utilidad contable|RLI) = /.test(html))return '<p>'+html.replace(/^.*?(?=\. |\.$)/,'<strong>$&</strong>')+'</p>'
 return '<p>'+html.replace(/[^.]+ = [^.]+/g,t=>'<strong>'+t+'</strong>')+'</p>'
 })
}
function openLesson(m,focus,back){
 lesson=m
 lab=null
 const section=units[m]
 const pending=section.findIndex(l=>!state.read.includes(l.id))
 activeUnit=focus??Math.max(0,pending)
 const u=section[activeUnit],pos=m*12+activeUnit
 const done=state.read.includes(u.id)
 const number=activeUnit+1
 view(`<div class="read">${back?btn('backReview:'+back,'← Volver a la corrección'):btn('learn','← Lecciones')}
 <div class="spread item">${cap(topics[m]+' · '+number+' / 12')}
 <select id="unitIndex" aria-label="Índice de lecciones">${list(section,(l,i)=>`<option value="${i}" ${i===activeUnit?'selected':''}>${state.read.includes(l.id)?'✓ ':''}${i+1}. ${esc(l.title)}</option>`)}</select></div>
 <h1>${esc(u.title)}</h1>
 <section class="short-unit">
 <h2>Definición</h2>${lessonParagraphs(u.definition)}
 <h2>Diferencias</h2>${lessonParagraphs(u.difference)}<p class="criterion"><b>Cómo decidir</b><br>${esc(u.criterion)}</p>
 <h2>Ejemplo resuelto</h2>${lessonParagraphs(u.example)}
 <h2>Practica tú</h2>
 ${pos===0?categoryExercise():''}<div id="slot0"></div>
 </section>
 <div class="row">${btn('unit:'+(pos-1),'← Anterior','',!activeUnit)}
 ${btn('read:'+activeUnit,done?'✓ Leído':'Marcar leído')}
 ${number<12?btn('unit:'+(pos+1),'Siguiente →','primary'):btn('learn','Volver a materias →','primary')}</div>
 ${box('Material de consulta · Lecturas ampliadas',list(lessons.slice(5*m,5*m+5),(l,i)=>box((state.read.includes(l.id)?'✓ ':'')+esc(l.title),reading(l.body)+cards(m*5+i)+lessonGuide(m*5+i))))}
 ${m===1?box('Catálogo · '+accounts.length+' cuentas','<input id="search" placeholder="Buscar una cuenta"><div id="dict"></div>'):''}
 <section><h2>Laboratorio</h2><p>Corrige al momento. La práctica asistida queda fuera de las notas.</p><div class="row">
 ${m===1?btn('lab:basic','Activo, pasivo y patrimonio')+btn('lab:class','Clasificar')+btn('lab:nature','Saldos y presentación')+btn('lab:guided','Asiento guiado')+btn('lab:entry','Debe y Haber'):btn('lab:calc','Nuevo ejercicio')}
 ${m===2?btn('lab:columns','Ocho columnas')+btn('lab:classified','Balance clasificado')+btn('lab:income','Estado de resultados'):''}
 ${btn('lab:case','Caso integrado')}${btn('lab:all','Práctica mixta')}</div><div id="slot5"></div></section></div>`,true)
 $('#unitIndex').onchange=e=>openLesson(m,+e.target.value,back)
 nextPractice('unit',0,true)
 const article=$('main .read')
 refreshTerms=mountGlossary(article,()=>[u.title,$('.short-unit').innerText,$('#slot5').innerText,...all('.read>details[open]').map(el=>el.innerText)].join(' '))
 article.addEventListener('toggle',refreshTerms,true)
 if($('#search')){
 const search=()=>{$('#dict').innerHTML=list(accounts.filter(a=>a.name.toLowerCase().includes($('#search').value.toLowerCase())),a=>`<div class="item"><b>${a.name}</b> · ${classes[a.k]} · ${a.sub}<p>${a.desc}. ${a.report} · aumenta al ${a.side}.</p><small>Ejemplo: un aumento de $1.000 se registra al ${a.side}. Al disminuir, usa el lado contrario.</small></div>`)}
 $('#search').oninput=search;search()
 }
}
function nextPractice(mode,slot=5,initial=false){
 all('[id^="slot"]').forEach(node=>node.replaceChildren())
 practiceMode=mode
 const random=n=>Math.floor(Math.random()*n)
 let q
 if(mode==='entry'||mode==='guided')q={...entries[random(entries.length)],source:'Laboratorio de partida doble'}
 else if(mode==='nature')q={...shuffle(situations)[0],source:'Diccionario de cuentas'}
 else if(mode==='class'||mode==='basic'){
 const pool=mode==='class'?classification:classification.filter(s=>s.a.k<3)
 q={...pool[random(pool.length)],source:'Gálvez y Clarke I p. 87 y II pp. 139–140'}
 if(mode==='basic')q.opts=classes.slice(0,3)
 }
 else if(['columns','classified','income'].includes(mode))q=worksheet(mode,random(490)+10)
 else if(mode==='calc')q=calc(lesson,random(18),random(490)+10)
 else if(mode==='case')q=integrated(lesson,random(490)+10)
 else {
 const ids=units[lesson][activeUnit].questions
 const pool=mode==='unit'?ids.map(id=>bank.find(q=>q.id===id)):bank.filter(x=>x.m===lesson)
 q=mode==='unit'?pool[(ids.indexOf(lab?.q.id)+1)%pool.length]:shuffle(pool.filter(x=>x.id!==lab?.q.id))[0]||pool[0]
 if(q.opts)q={...q,opts:shuffle(q.opts)}
 if(!initial){state.seen=[...new Set([...state.seen,q.id])];save()}
 }
 if(lab?.q.p===q.p&&mode!=='all'&&mode!=='unit')return nextPractice(mode,slot)
 lab={q:{...q,m:lesson},slot}
 renderLab()
 if(!initial)$('#slot'+slot).scrollIntoView({block:'nearest'})
}
function renderLab(){
 const {q,slot,x,done}=lab
 const target=unitFor({...q,m:lesson},chapter({...q,m:lesson}))
 $('#slot'+slot).innerHTML=`<aside>${cap('Práctica · '+esc(q.f))}<p>${esc(q.p)}</p>
 ${done?`<b class="${lab.ok?'good':'bad'}">${lab.ok?'Correcto':'Revisa el procedimiento'}</b>${solution(q,lab.x,lab.ok)}${practiceMode==='unit'||target===activeUnit?'':btn('unit:'+(lesson*12+target),'Repasar · '+units[lesson][target].title)} ${btn('next','Otra situación →','primary')}`:`${practiceMode==='guided'?'<p>'+['Completa los montos en el Debe o el Haber. Ya tienes las cuentas y sus clases.','Ahora elige también la clase de cada cuenta.','Registra tú el asiento completo.'][Math.min(guide,2)]+'</p>':''}<div id="practice">${answerUI(q,x,practiceMode==='guided'?Math.max(0,2-guide):0)}</div>${btn('check','Comprobar','primary')}`}</aside>`
 if(!done)bind('#practice',x=>lab.x=x)
 refreshTerms?.()
}
function restore(e){
 const file=e.target.files[0]
 if(!file)return
 file.text().then(s=>{
 const data=JSON.parse(s)
 if(data.version!==1||!['history','results','seen','read'].every(k=>Array.isArray(data[k]))||data.run||!Number.isFinite(data.cut)||data.cut<=0||data.cut>=100||(!Number.isInteger(data.practice)||data.practice<0))throw Error()
 const validated=fresh()
 if(data.postings){
 const {index,filter,solved}=data.postings
 const valid=i=>Number.isInteger(i)&&i>=0&&i<journalCases.length
 if(!valid(index)||!Number.isInteger(filter)||(filter!==-1&&journalCases[index].zone!==filter)||!Array.isArray(solved)||!solved.every(valid))throw Error()
 validated.postings={index,filter,solved:[...new Set(solved)]}
 }
 if(data.site){
 const {mode,learned,solved,results=[],factor}=data.site
 if(![0,1,2].includes(mode)||![learned,solved].every(n=>Number.isInteger(n)&&n>=0&&n<=11)||![1,2,3,4].includes(factor)||!Array.isArray(results)||!results.every(x=>typeof x==='boolean')||!(results.length===solved||solved===11&&results.length===17))throw Error()
 validated.site={mode,learned,solved,results,factor,responses:Array.isArray(data.site.responses)?data.site.responses.filter(x=>typeof x==="string"):[],points:results.filter(Boolean).length}
 }
 validated.cut=data.cut;validated.practice=data.practice;validated.read=data.read.filter(id=>[...lessons,...units.flat()].some(l=>l.id===id));validated.seen=data.seen.filter(id=>practiceById.has(id))
 for(const r of data.results){
 const result=recoverAttempt(r,validated.history)
 validated.history.push(...result.rows);validated.results.push(result)
 }
 if(!state.run&&confirm('¿Reemplazar tu progreso por este respaldo?')){state=validated;save();home()}
 }).catch(()=>alert('Respaldo inválido o incompatible.'))
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button[data-act]')
 if(!b)return
 const [a,v]=b.dataset.act.split(':'),n=Number(v),r=state.run
 if(r){
 if(r.end&&Date.now()>=r.end)return submit()
 if(a==='pick')r.answers[r.i]=r.list[r.i].opts[n]
 else if(a==='skip')r.answers[r.i]='?'
 else if(a==='jump')r.i=n
 else if(a==='move')r.i+=n
 else if(a==='submit'){
 const pending=r.list.length-answeredCount(r)
 if(confirm(pending?'Quedan '+pending+' respuestas vacías o incompletas. Valen cero. ¿Entregar igual?':'¿Entregar tus respuestas?'))submit()
 return
 }
 save();question();return
 }
 const routes={portal:'#inicio',home:'#test',learn:'#lecciones',site:'#asientos'}
 if(Object.hasOwn(routes,a)&&location.hash!==routes[a]){
 location.hash=routes[a]
 return
 }
 switch(a){
 case 'portal':view(portalCards(),-1);break
 case 'site':siteView(state,save,view);break
 case 'home':home();break
 case 'learn':learn();break
 case 'category':{
 const [index,choice]=v.split('-').map(Number)
 const [,correct,why]=categoryPractice[index]
 const group=b.closest('.item')
 group.querySelectorAll('button').forEach(el=>el.classList.toggle('chosen',el===b))
 const feedback=group.querySelector('[role=status]')
 feedback.className=correct===choice?'good':'bad'
 feedback.textContent=(correct===choice?'Correcto. ':'Revisa el origen del dinero. ')+why
 break
 }

 case 'study':{
 const [result,i]=v.split('-').map(Number),q=state.results[result].list[i]
 openLesson(q.m,unitFor(q,chapter(q)),v);break}
 case 'backReview':{
 const [result,i]=v.split('-').map(Number)
 showResult(state.results[result])
 const target=$('#correction-'+i),group=target.closest('details')
 if(group)group.open=true
 target.scrollIntoView();break}
 case 'lesson':openLesson(n);break
 case 'unit':openLesson(Math.floor(n/12),n%12,$('[data-act^="backReview:"]')?.dataset.act.split(':')[1]);break
 case 'read':{const id=units[lesson][n].id;state.read=[...new Set([...state.read,id])];save();b.textContent='✓ Leído';$('#unitIndex').selectedOptions[0].textContent='✓ '+(n+1)+'. '+units[lesson][n].title;break}
 case 'lab':guide=0;nextPractice(v);break
 case 'pick':lab.x=lab.q.opts[n];renderLab();break
 case 'check':{
 const el=$('#practice input,#practice select')
 if(el)el.dispatchEvent(new Event('input',{bubbles:true}))
 lab.ok=check(lab.q,lab.x);lab.done=true;state.practice++;save();renderLab();break}
 case 'next':if(lab.ok)guide=Math.min(3,guide+1);nextPractice(practiceMode,lab.slot);break
 case 'custom':custom();break
 case 'formulaTest':custom();$('#formulaOnly').checked=true;update();break
 case 'general':case 'clear':all('.qty').forEach(x=>x.value=a==='general'?2:0);update();break
 case 'go':start(-1,select(filters,all('.qty').map(x=>+x.value),rows(),all('.filter')[4].selectedIndex?'random':'auto'),+$('#limit').value);break
 case 'stage':{
 const m=Math.floor(n/9)
 if(Number.isInteger(n)&&paths[n]&&n%9<=progressByTopic()[m])start(-1,stageQuestions(n),0,n)
 break}
 case 'start':if([4,5].includes(n)&&examReady())start(n,select(n===5?reserve:bank,quota(n),rows(),'auto',n),minutes[n]);break
 case 'review':{
 const qs=pending().slice(0,12).map(r=>practiceById.get(r.id))
 if(qs.length)start(-1,retryQuestions(qs),0,null,true)
 break}
 case 'retry':{
 const result=state.results[n]
 const qs=result.list.filter((_,i)=>!result.rows[i].ok).map(q=>practiceById.get(q.id)??q)
 if(qs.length)start(-1,retryQuestions(qs),0,null,true)
 break}
 case 'result':showResult(state.results[n]);break
 case 'export':{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));link.download='obra-progreso.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);break}
 }
})
setInterval(tick,300)
document.addEventListener('visibilitychange',tick)
all('nav button').forEach((b,i)=>{
 b.insertAdjacentHTML('afterbegin',`<svg width="30" height="30" viewBox="0 0 80 80" aria-hidden="true">${symbols[i]}</svg>`)
})
function openRoute(){
 if(state.run)return question()
 switch(location.hash){
 case '#3d':case '#asientos':siteView(state,save,view);break
 case '#test':home();break
 case '#lecciones':learn();break
 default:view(portalCards(),-1)
 }
}
window.addEventListener('hashchange',openRoute)
openRoute()
