import {units} from './short-lessons.js'
import {decisions} from './decisions.js'
import {theoryQuestion} from './theory.js'
import {formulaItems} from './formulas.js'
import {transfer} from './transfer.js'
import {concepts} from './concepts.js'
import {legacy,refs} from './material.js'
import {entries,fmt,account,classes} from './ledger.js'
export const topics=['Impuesto de primera categoría','Clasificación de cuentas','Balance y estado de resultados']
export const types=['Teoría','Aplicación','Ejercicios']
export const levels=['Básica','Intermedia','Avanzada']
export const bank=[], reserve=[]
export const shuffle=a=>{
 const b=[...a]
 for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b
}
function add(m,t,f,d,source,data,final=false){
 const list=final?reserve:bank
 list.push({m,t,f,d,source,origin:source.startsWith('Gálvez')||source.startsWith('Pauta')||source.startsWith('Ayudantía')?'Adaptación':'Original',id:(final?'R':'B')+list.length,...data})
}
const book=p=>'Gálvez y Clarke (2013) · cap. '+(p<100?'I':p<200?'II':p<300?'III':'IX')+' · p. '+p+' · '+({87:'ej. 1–3',88:'ej. 3–4',139:'ej. 1–3',140:'ej. 4',205:'ej. 1–3',206:'ej. 3–4',604:'§2.4',605:'§2.4.1 y PPM',607:'§2.4.3'}[p])
const i2='Pauta I2 2024 · Contabilidad · diario de marzo, mayor y balance'
const ay='Ayudantía 6 · Ejercicio 2 · B1:B10 · conciliación corregida, tasa supuesta'
export function calc(m,j,s){
 const z=1000*s
 const tax=(v)=>Math.max(0,v)*.25
 const r=18*z, a=3*z,b=2*z,base=r+a-b
 const taxCases=[
 ['Conciliación','Resultado '+r+', agregado '+a+' y deducción '+b+'. Determina la RLI.',base,'Resultado + agregado − deducción'],
 ['Impuesto determinado','RLI '+base+'. Calcula IDPC antes de créditos.',tax(base),'RLI positiva × 25%'],
 ['Resultado neto','Utilidad antes de impuesto '+r+', RLI '+base+'. Calcula utilidad neta sin diferidos.',r-tax(base),'Resultado − impuesto sobre la RLI'],
 ['PPM','Impuesto '+tax(base)+', PPM '+a+'. Calcula saldo a pagar.',tax(base)-a,'Impuesto − anticipos'],
 ['Saldo a favor','PPM '+6*z+', IDPC '+tax(base)+'. Calcula excedente positivo.',6*z-tax(base),'Anticipos − impuesto'],
 ['Agregado','Resultado '+r+', RLI '+base+' y deducciones '+b+'. Reconstruye el agregado.',a,'Base − resultado + deducciones'],
 ['Deducción','Resultado '+r+', agregado '+a+', RLI '+base+'. Reconstruye la deducción.',b,'Resultado + agregado − base'],
 ['Base inversa','IDPC antes de créditos '+tax(base)+'. ¿Cuál fue la base positiva?',base,'Impuesto ÷ 0,25'],
 ['Pérdida','Pérdida contable '+b+' y agregado '+a+'. Calcula IDPC.',tax(a-b),'25% × máximo entre cero y agregado menos pérdida'],
 ['Depreciación fiscal','Máquina de '+84*z+', vida tributaria dada 7 años, sin residual. Cuota normal lineal por 3 meses completos.',3*z,'Costo ÷ 84 meses × 3'],
 ['Depreciación acelerada','Equipo de '+90*z+', vida normal 9 años y acelerada autorizada 3 años. Sin residual. Deducción adicional del primer año completo frente a la normal.',20*z,'Costo ÷ 3 − costo ÷ 9'],
 ['Exceso contable','Gasto contable '+5*z+', aceptado '+a+'. Agrega solo el exceso al resultado '+r+'. ¿RLI?',r+b,'Resultado + exceso'],
 ['Gastos aceptados','Ventas '+40*z+', costos '+15*z+', gastos totales '+7*z+' que incluyen '+a+' no deducibles sujetos a agregado. ¿RLI?',21*z,'Ventas − costos − gastos + agregado'],
 ['Ajustes','Ventas '+40*z+', costos '+15*z+', gastos aceptados '+7*z+' y rebaja fiscal adicional '+b+'. Calcula IDPC.',4*z,'(Ventas − costos − gastos − rebaja) × 25%'],
 ['Impuesto y saldo','Resultado '+r+', agregado '+a+', deducción '+b+', anticipos '+b+'. Saldo a pagar.',tax(base)-b,'(Resultado + agregado − deducción) × 25% − anticipos'],
 ['Anticipo mensual','Ventas del mes base '+40*z+'. Anticipo didáctico de 2% sobre ventas. ¿Monto del PPM?',.8*z,'Ventas × 0,02'],
 ['Diferencia fiscal','Depreciación contable '+b+' ya descontada. Deducción fiscal total '+5*z+'. Resultado '+r+'. ¿RLI?',r-3*z,'Resultado + cuota contable − cuota fiscal'],
 ['Base negativa','Resultado '+b+' y rebaja autorizada '+a+'. Determina la base con signo.',-z,'Resultado − rebaja, incluso si resulta pérdida']
 ]
 const bal=[
 ['Ecuación patrimonial','Activo '+40*z+', deudas '+15*z+'. Patrimonio final.',25*z,'Activo − pasivo'],
 ['Pasivos','Patrimonio '+r+', activos '+33*z+'. Deudas.',15*z,'Activo − patrimonio'],
 ['Activos','Capital '+r+', deuda '+b+' y reservas '+a+'. Activo total sin otras partidas.',23*z,'Capital + reservas + pasivo'],
 ['Activo corriente','Caja '+a+', clientes CP '+b+', stock '+4*z+', terreno de uso propio '+r+'. Activo corriente.',9*z,'Caja + clientes + stock'],
 ['Valor libro','Equipo '+r+', depreciación acumulada '+a+'. Valor libro.',15*z,'Costo − depreciación acumulada'],
 ['Depreciación del ejercicio','Excavadora '+84*z+', residual '+12*z+', 6 años, método lineal. Cuota mensual.',z,'(Costo − residual) ÷ 72'],
 ['Utilidad bruta','Ventas '+r+', costo de venta '+7*z+', administración '+a+'. Utilidad bruta.',11*z,'Ventas − costo'],
 ['Resultado operacional','Utilidad bruta '+r+', gastos de venta '+a+', administración '+b+'. Resultado operacional.',13*z,'Bruta − venta − administración'],
 ['Resultado antes de impuestos','Operacional '+r+', intereses gasto '+a+', otros ingresos '+b+'. Resultado antes de impuestos.',17*z,'Operacional − intereses + otros ingresos'],
 ['Resultado neto','Resultado antes de impuesto '+r+', gasto por impuesto '+4*z+'. Resultado neto.',14*z,'Resultado antes de impuesto − gasto por impuesto'],
 ['Cierre','Patrimonio inicial '+r+', aportes '+a+', pérdida '+b+', dividendos '+z+'. Patrimonio final.',18*z,'Inicial + aportes − pérdida − dividendos'],
 ['Mayor','Banco abre con '+r+', cobros '+b+', pagos '+a+'. Saldo deudor.',17*z,'Saldo + cobros − pagos'],
 ['Ocho columnas','Sumas de una cuenta de ingresos: Debe '+b+', Haber '+r+'. ¿Monto a Ganancias?',16*z,'Saldo acreedor = Haber − Debe'],
 ['Inventario','Stock inicial '+a+', compras '+r+', costo vendido '+7*z+'. Stock final.',14*z,'Inicial + compras − costo de venta'],
 ['Intereses','Se adeuda '+80*z+' al 1% mensual todo marzo. Gasto del mes.',.8*z,'Principal × tasa mensual'],
 ['Cuentas por cobrar','Ventas a crédito '+r+', cobros '+a+', devoluciones '+b+'. Clientes final si inició en cero.',13*z,'Ventas − cobros − devoluciones'],
 ['Compra mixta','Excavadora de '+84*z+' con transferencia de '+20*z+' y saldo a 90 días. Aumento del pasivo corriente.',64*z,'Costo − transferencia'],
 ['Costo inicial','Máquina '+r+', flete inicial necesario '+b+', instalación indispensable '+z+'. Costo activado.',21*z,'Precio + flete + instalación']
 ]
 if(m===1){
 const item=entries[j%entries.length]
 return {...item,p:item.p+' Registra únicamente la operación descrita.',source:'Laboratorio original · partida doble, Gálvez y Clarke II p. 139'}
 }
 const [f,p,v,e]=(m?bal:taxCases)[j%18]
 // Las expresiones usan múltiplos de z, igual que los datos del caso.
 const steps=(m?[
 '40 − 15','33 − 18','18 + 3 + 2','3 + 2 + 4','18 − 3','(84 − 12) ÷ [72 meses]',
 '18 − 7','18 − 3 − 2','18 − 3 + 2','18 − 4','18 + 3 − 2 − 1','18 + 2 − 3',
 '18 − 2','3 + 18 − 7','80 × [0,01]','18 − 3 − 2','84 − 20','18 + 2 + 1'
 ]:[
 '18 + 3 − 2','19 × [0,25]','18 − (19 × [0,25])','4.75 − 3','6 − 4.75',
 '19 − 18 + 2','18 + 3 − 19','4.75 ÷ [0,25]','(3 − 2) × [0,25]',
 '84 ÷ [84 meses] × [3 meses]','90 ÷ [3 años] − 90 ÷ [9 años]','18 + (5 − 3)',
 '40 − 15 − 7 + 3','(40 − 15 − 7 − 2) × [0,25]','(18 + 3 − 2) × [0,25] − 2',
 '40 × [0,02]','18 + 2 − 5','2 − 3'
 ])[j%18].replace(/\[([^\]]+)\]|\d+(?:\.\d+)?/g,(n,literal)=>literal??fmt(+n*z))
 return {f,p:(m?'':'Caso simplificado · IDPC supuesto 25%, sin otros ajustes. ')+p,v:Math.round(v),e:e+'. '+steps+' = '+fmt(v),source:m?(j%18===17?book(140):i2):([3,4,15].includes(j%18)?book(605):ay)}
}
for(let m=0;m<3;m++){
 const rows=concepts[m]
 rows.forEach(([page,f,def,caseText],i)=>{
 const others=[1,5,11].map(k=>rows[(i+k)%18])
 const e=f+' · '+def+'.'
 add(m,0,f,0,book(page),theoryQuestion(m,i))
 add(m,1,f,1,book(page),{application:true,p:caseText,v:f,opts:[f,...others.map(x=>x[1])],e})
 add(m,0,f,1,book(page),theoryQuestion(m,i,true),true)
 add(m,1,f,2,book(page),{application:true,p:transfer[m][i]+' Elige el fundamento.',v:def,opts:[def,...others.map(x=>x[2])],e},true)
 })
 for(let j=0;j<54;j++){
 const q=calc(m,m===1?(j*37)%entries.length:j,7+j*2)
 add(m,2,q.f,j%3,q.source,q,j>=36)
 }
}
for(const q of legacy){
 const m=['IDPC','CUENTAS','ESTADOS'].indexOf(q.topic),n=+q.id.slice(-3)
 const t=q.type==='numeric'?2:(m===0?[4,7,8,9,16,17,21,22,23,24,25].includes(n):m===1?n>=11&&n<=44||n===50:n>=11&&n<=19)?1:0
 const opts=q.options?.map(x=>x==='Gasto (costo de ventas)'?'Costo de ventas':x)
 add(m,t,q.subtopic,['basico','intermedio','avanzado'].indexOf(q.difficulty),'Banco previo · '+q.id+' · referencias declaradas: '+q.sourceIds.map(k=>refs[k]?.title).join(', '),{p:q.prompt,v:q.answer??opts[q.correctIndex],opts,e:q.explanation})
}
add(2,1,'Inventario',2,'Pauta Examen AyF · P2 filas 34–40',{p:'Una tienda sin ventas en corto presenta inventario físico negativo y el balance cuadra. ¿Qué revisarías primero?',opts:['Saldos iniciales, entradas y costo descargado','Solo la suma de columnas','El capital para absorber el signo'],v:'Saldos iniciales, entradas y costo descargado',e:'Un cuadre aritmético no demuestra que las salidas estén respaldadas por unidades disponibles.'})
export function integrated(m,s){
 const z=s*1000
 const p=`Obra ${s} · Los socios depositan $${fmt(20*z)} en Banco y la empresa recibe allí un préstamo a corto plazo de $${fmt(10*z)}. Compra materiales por $${fmt(6*z)} y consume $${fmt(4*z)} en una obra que entrega y cobra por $${fmt(15*z)}. Paga $${fmt(3*z)} de administración, incluidos $${fmt(z)} que debe agregar a la base tributaria. Todos los pagos y cobros pasan por Banco. El IDPC queda pendiente de pago. Usa una tasa supuesta de 25 %, sin impuestos diferidos ni otras operaciones. `
 const cases=[
 {p:p+'Determina la utilidad contable antes de impuestos, la base tributaria, el impuesto y la utilidad neta en pesos.',fields:['Resultado antes de impuesto','RLI','IDPC','Utilidad neta'],v:[8*z,9*z,2.25*z,5.75*z],e:`Resultado contable = ${fmt(15*z)} − ${fmt(4*z)} − ${fmt(3*z)} = ${fmt(8*z)}. Solo se consumió parte de los materiales.
RLI = ${fmt(8*z)} + ${fmt(z)} = ${fmt(9*z)}. El agregado revierte el gasto que la ley impide rebajar.
IDPC = ${fmt(9*z)} × 25 % = ${fmt(2.25*z)}.
Utilidad neta = ${fmt(8*z)} − ${fmt(2.25*z)} = ${fmt(5.75*z)}. El impuesto se resta de la utilidad contable.`},
 {p:p+'Registra solo el consumo de materiales asociado a la obra vendida.',v:[['Costo de ventas',4*z,0],['Materiales',0,4*z]],e:'Carga el costo de lo entregado y abona el inventario consumido.'},
 {p:p+'Calcula en pesos los saldos finales de Banco y Materiales y los totales del balance. Incluye el impuesto pendiente.',fields:['Banco','Materiales finales','Activo','Pasivo','Patrimonio'],v:[36*z,2*z,38*z,12.25*z,25.75*z],e:`Banco = ${fmt(20*z)} + ${fmt(10*z)} − ${fmt(6*z)} + ${fmt(15*z)} − ${fmt(3*z)} = ${fmt(36*z)}. Materiales = ${fmt(6*z)} − ${fmt(4*z)} = ${fmt(2*z)}. Activo = ${fmt(38*z)}.
Resultado = ${fmt(15*z)} − ${fmt(4*z)} − ${fmt(3*z)} = ${fmt(8*z)}. IDPC pendiente = (${fmt(8*z)} + ${fmt(z)}) × 25 % = ${fmt(2.25*z)}.
Pasivo = préstamo + impuesto = ${fmt(12.25*z)}. Patrimonio = aporte + resultado − impuesto = ${fmt(25.75*z)}. Juntos suman ${fmt(38*z)}, igual al activo.`}]
 return {m,t:2,d:2,f:'Caso integrado',p,source:i2+' · variante original',id:'X'+m+'-'+s,...cases[m]}
}
// Reconstrucción de movimientos del libro diario y del mayor, con montos adaptados.
const moves=[
 ['01/03','Aporte de socios por banco','Banco','Capital'],
 ['01/03','Préstamo recibido por banco a seis meses','Banco','Préstamos CP'],
 ['05/03','Retiro del banco para caja chica','Caja chica','Banco'],
 ['12/03','Anticipo de cliente por banco para una obra pendiente del próximo trimestre','Banco','Anticipos de clientes CP'],
 ['20/03','Sueldos de administración del mes pagados por transferencia','Sueldos administrativos','Banco'],
 ['22/03','Arriendo de oficina del mes por transferencia','Arriendo de oficina','Banco'],
 ['27/03','Materiales aplicados al costo de la obra vendida','Costo de ventas','Materiales'],
 ['31/03','Interés bancario del mes pagado por transferencia','Intereses gasto','Banco']
]
for(const [date,label,d,h] of moves)for(const debit of [true,false]){
 const name=debit?d:h
 add(1,1,'Diario · '+label,1,i2+' · '+date,{p:label+'. ¿Qué cuenta va al '+(debit?'Debe':'Haber')+'?',opts:[...new Set([d,h,'Clientes','Proveedores'])],v:name,e:d+' se carga y '+h+' se abona. '+account(name).desc+'.'})
}
// Los problemas originales que comparten solo un fundamento con un texto
// conservan la referencia, pero no se contabilizan como adaptaciones.
for(const q of [...bank,...reserve]){
 if(q.t!==2)continue
 if(q.m===0&&!['PPM','Saldo a favor','Anticipo mensual','Gastos aceptados','Ajustes','Conciliación','Resultado neto','Agregado','Deducción','Exceso contable','Impuesto determinado','Base inversa','Impuesto y saldo'].includes(q.f)){
 q.origin='Original';q.source='Caso original · conciliación, Gálvez y Clarke IX p. 607 · supuestos expresos'
 }
 if(q.m===2&&!['Compra mixta','Depreciación del ejercicio','Intereses','Costo inicial','Mayor'].includes(q.f)){
 q.origin='Original';q.source='Caso original · Gálvez y Clarke I p. 87 y III p. 205'
 }
}
const recon=[
 ['Ingresos reconocidos',405,'400 de ventas + 5 de rendimientos'],
 ['Margen bruto',250,'400 de ventas − 150 de costo'],
 ['Resultado antes de amortización e IDPC',182,'405 − 150 − 70 − 3'],
 ['Resultado financiero antes de IDPC',172,'182 − 10 de amortización'],
 ['Monto a reincorporar por el gasto no deducible',3,'El gasto redujo la utilidad en 3. Como la ley impide esa rebaja, hay que devolver a la base los 3'],
 ['Base fiscal corregida',175,'172 + 3, sin otras diferencias'],
 ['Impuesto según la fórmula original, antes de corregir',43,'172 × 25%'],
 ['IDPC tras el agregado',43.75,'175 × 25%'],
 ['Aumento de impuesto por corregir la base',.75,'3 × 25%'],
 ['Resultado neto corregido sin diferidos',128.25,'172 − 43,75'],
 ['Base si solo 1 de los 3 fuera no deducible',173,'172 + 1'],
 ['Base si el total admitido por amortización fuera 12 en vez de 10',173,'172 + 3 − 2'],
 ['Base si la amortización admitida fuera solo 6',179,'172 + 3 + 4'],
 ['Saldo por pagar si ya se anticiparon 20',23.75,'43,75 − 20']
]
for(const [label,v,e] of recon)add(0,2,'Conciliación de pauta',2,ay,{p:'Datos en millones: ventas 400, rendimientos afectos 5, costo 150, administración 70, gasto adicional de 3 registrado en contabilidad que la ley no permite rebajar, amortización contable y fiscal 10. Tasa supuesta 25%. El cálculo inicial aplicó la tasa a la utilidad contable sin ajustes. Responde en pesos. '+label+'.',v:v*1e6,e:e+' millones. En pesos: '+fmt(v*1e6)})
for(const [f,v,e] of [
 ['Ventas totales',45,'15 + 30'],['Costo de ventas',27,'9 + 18'],['Margen bruto',18,'45 − 27'],['Clientes pendientes',10,'30 − 20'],['Existencias finales',3,'20 + 10 − 27'],['Saldo del banco',105,'100 − 20 − 10 + 15 + 20'],['Total de activos',138,'105 + 20 + 3 + 10'],['Patrimonio final',138,'100 + 20 + 18'],['Activo corriente',118,'105 + 3 + 10'],['Stock inicial mínimo para evitar saldo final negativo',17,'27 − 10']
])add(2,2,'Reconstruir balance',2,'Pauta Examen AyF · P2 filas 2–40 · stock inicial añadido y cifras adaptadas',{p:'Aportes: banco 100 y mercaderías 20. Compra mobiliario de uso por 20 y mercaderías por 10, ambos vía banco. Vende por 15 al contado depositado y 30 a crédito, con costos 9 y 18. Cobra 20 de la venta a crédito por banco. Sin otros movimientos. Cifras en miles, responde en pesos. '+f+'.',v:1000*v,e:e+' miles = '+fmt(1000*v)})
// Orden editorial del núcleo. Los identificadores permanecen estables.
const core=[]
for(const [i,[a,o]] of [[17,11],[18,10],[15,12],[18,10],[28,0],[4,23],[17,11],[19,9],[14,14]].entries()){
 if(i===5){
 for(const [date,label,d,h] of moves.slice(0,4)){
 const amt=320000
 add(1,2,'Diario · '+label,1,i2+' · '+date,{p:label+' por $320.000. Completa el asiento.',v:[[d,amt,0],[h,0,amt]],e:'Debe '+d+' y Haber '+h+' por '+fmt(amt)+'.'})
 }
 }
 for(const [j,origin] of ['Adaptación','Original'].entries()){
 const pool=bank.filter(q=>q.m*3+q.t===i&&q.origin===origin)
 if(i===2||i===8)pool.reverse()
 core.push(...pool.slice(0,j?o:a))
 }
}
bank.splice(0,bank.length,...core,...bank.filter(q=>!core.includes(q)))

// Hojas de trabajo independientes del banco evaluable.
export function worksheet(mode,s){
 const z=s*1000
 const sales=30*z,cost=12*z,admin=4*z,interest=z,tax=3.25*z
 const profit=sales-cost-admin-interest-tax
 const source='Laboratorio original · Gálvez y Clarke III pp. 205–206'
 if(mode==='columns'){
 const examples=[
 ['Banco',30,9,2,4],['Proveedores',4,14,3,5],['Capital',0,20,3,5],
 ['Ventas',2,32,3,7],['Arriendo de oficina',5,1,2,6],['Costo de ventas',14,2,2,6]
 ]
 const [name,d,h,side,dest]=examples[s%examples.length]
 const fields=['Débitos','Créditos','Saldo deudor','Saldo acreedor','Activo','Pasivo y patrimonio','Pérdidas','Ganancias']
 const v=[d*z,h*z,0,0,0,0,0,0]
 v[side]=v[dest]=Math.abs(d-h)*z
 return {p:'Completa la fila de '+name+'. Cargos por '+fmt(d*z)+' y abonos por '+fmt(h*z)+'. Escribe cero en cada casilla sin movimiento.',fields,v,f:'Balance de ocho columnas',source,e:'Compara las sumas. El exceso corresponde a '+fields[side]+'. Traslada ese importe a '+fields[dest]+'.'}
 }
 const balances=[['Ventas',sales],['Costo de ventas',cost],['Arriendo administrativo',admin],['Intereses gasto',interest],['Gasto por impuesto',tax],['Banco',18*z],['Clientes CP',6*z],['Materiales',5*z],['Maquinaria',22*z],['Depreciación acumulada',3*z],['Capital inicial',20*z],['Préstamos LP',10*z],['Proveedores',5*z],['IDPC por pagar',tax]]
 const p='Saldos en pesos, sin otros movimientos patrimoniales. Selecciona lo pertinente y presenta costos y gastos en valor positivo. '+shuffle(balances).map(([n,x])=>n+' '+fmt(x)).join(' · ')
 if(mode==='classified')return {p,source,f:'Balance clasificado',fields:['Activo corriente','Activo no corriente neto','Activo total','Pasivo corriente','Pasivo no corriente','Patrimonio final'],v:[29*z,19*z,48*z,5*z+tax,10*z,20*z+profit],e:'Suma banco, clientes y materiales. Resta la depreciación acumulada a maquinaria. Proveedores e impuesto vencen en el corto plazo. Agrega la utilidad neta al capital y comprueba activo = pasivo + patrimonio.'}
 return {p,source,f:'Estado de resultados',fields:['Ventas','Costo de ventas','Utilidad bruta','Resultado operacional','Resultado antes de impuestos','Utilidad neta'],v:[sales,cost,sales-cost,sales-cost-admin,sales-cost-admin-interest,profit],e:'A ventas descuenta primero el costo, después arriendo, intereses y finalmente el gasto de impuesto. No vuelvas a descontar el pasivo por impuesto ni la depreciación acumulada.'}
}
for(const q of formulaItems())(q.reserved?reserve:bank).push(q)

for(const q of decisions)bank.push({...q,f:'Decisión · '+units[q.m][q.unit].title})
