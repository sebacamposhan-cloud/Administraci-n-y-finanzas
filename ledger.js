export const classes=['Activo','Pasivo','Patrimonio','Ingreso','Costo','Gasto','Correctora de activo']
export const accounts=[]
function group(k,sub,desc,names){
 for(const name of names.split('|')){
 const debit=[0,4,5].includes(k)!=(name==='Pérdidas acumuladas')
 accounts.push({name,k,sub,desc,debit,side:debit?'Debe':'Haber',report:k<3||k===6?'Balance':'Resultados'})
 }
}
group(0,'Corriente','Disponible para pagos inmediatos','Banco|Caja|Caja chica|Depósitos a la vista|Fondos por rendir en caja')
group(0,'Corriente','Derecho de cobro dentro del año','Clientes|Documentos por cobrar CP|Intereses por cobrar CP|Préstamos al personal CP|Arriendos por cobrar CP|Dividendos por cobrar CP|Retenciones por cobrar CP|Deudores varios CP')
group(0,'Corriente','Recurso disponible para consumo o venta en el ciclo normal','Materiales|Existencias|Repuestos menores|Mercaderías|Productos terminados|Obras en curso para venta|Combustible en bodega|Cemento en bodega|Acero en bodega|Madera en bodega|Suministros|Terrenos para venta')
group(0,'Corriente','Derecho a recibir bienes o servicios en el ciclo','Anticipo a proveedores|Seguros anticipados CP|Arriendos anticipados CP|Suscripciones anticipadas CP')
group(0,'No corriente','Bien físico de uso prolongado en la empresa','Maquinaria|Mobiliario|Vehículos|Camiones|Grúas|Excavadoras|Andamios reutilizables|Equipos topográficos|Equipos informáticos|Edificios|Terrenos de uso propio|Instalaciones|Herramientas mayores|Plantas industriales|Equipos de laboratorio|Bodegas propias|Equipos de seguridad duraderos')
group(0,'No corriente','Derecho intangible controlado de uso prolongado','Software adquirido|Patentes adquiridas|Licencias plurianuales')
group(0,'No corriente','Derecho de cobro fuera del ciclo y después de doce meses','Préstamos por cobrar LP|Depósitos en garantía LP|Documentos por cobrar LP')
group(1,'Corriente','Obligación exigible dentro del año','Proveedores|Sueldos por pagar|Intereses por pagar|Arriendos por pagar|IDPC por pagar|Dividendos por pagar|Honorarios por pagar|Préstamos CP|Cuotas corrientes de deuda|Documentos por pagar CP|Servicios por pagar|Acreedores CP|Comisiones por pagar|Bonos al personal por pagar|Vacaciones por pagar|Anticipos de clientes CP|Seguros por pagar|Fletes por pagar')
group(1,'No corriente','Deuda cuyo pago puede diferirse más de un año, fuera del ciclo','Préstamos LP|Bonos emitidos LP|Hipotecas por pagar LP|Documentos por pagar LP|Acreedores LP')
group(2,'Fondos propios','Participación residual de propietarios, incluidos resultados retenidos','Capital|Reservas|Utilidades retenidas|Pérdidas acumuladas|Prima de emisión|Reserva estatutaria')
group(3,'Operacional','Contraprestación ganada por actividad ordinaria','Ventas|Servicios prestados|Ingresos por construcción|Ingresos por asesorías|Ingresos por mantenimiento|Ingresos por montaje')
group(3,'Otros ingresos','Rendimiento ganado fuera de la operación principal','Intereses ganados|Ganancia en venta de equipos|Dividendos ganados')
group(4,'Costo de ventas','Recurso consumido atribuible a ventas reconocidas','Costo de ventas|Materiales consumidos en obra vendida|Mano de obra de obra vendida|Subcontratos de obra vendida|Fletes de obra vendida|Costos indirectos de obra vendida')
group(5,'Administración','Consumo administrativo devengado durante el período','Sueldos administrativos|Arriendo de oficina|Agua de oficina|Electricidad de oficina|Telefonía de oficina|Internet de oficina|Aseo de oficina|Papelería consumida|Depreciación de oficina|Seguro del período|Honorarios administrativos|Gastos legales|Gastos de auditoría|Mantención de oficina|Vigilancia de oficina')
group(5,'Ventas','Consumo asociado a comercializar productos','Publicidad|Comisiones de venta|Sueldos de vendedores')
group(5,'Financiero','Costo financiero del período llevado a resultados','Intereses gasto|Comisiones bancarias')
group(5,'Tributario','Cargo a resultados por impuesto a la renta','Gasto por IDPC')
group(6,'No corriente','Consumo acumulado que disminuye el valor libro','Depreciación acumulada de maquinaria|Depreciación acumulada de mobiliario|Depreciación acumulada de vehículos|Depreciación acumulada de edificios|Amortización acumulada de software')
export const account=name=>accounts.find(x=>x.name===name)
export const fmt=x=>Number(x).toLocaleString('es-CL')
export const situations=accounts.flatMap(a=>[
 ['Clasifica la cuenta «'+a.name+'».',classes[a.k],classes],
 ['¿Dónde presentas «'+a.name+'» antes de cerrar resultados?',a.report,['Balance','Resultados']],
 ['¿En qué columna aumenta el saldo natural de «'+a.name+'»?',a.side,['Debe','Haber']]
].map(([p,v,opts],i)=>({p,v,opts,f:['Clasificación','Presentación','Saldo normal'][i]+' · '+a.sub,e:a.desc+'. '+classes[a.k]+' · '+a.sub+' · '+a.report+' · aumenta en '+a.side+'.',a})))
export const entries=[]
function post(p,d,h,f,split=false){
 const amt=10000*(entries.length%89+11)
 const rows=[[d,amt,0],[h,0,split?amt*.4:amt]]
 if(split)rows.push([split,0,amt*.6])
 entries.push({p:p.replace('@',fmt(amt)),v:rows,f,e:rows.map(([n,x,y])=>n+' · '+classes[account(n).k]+' · '+(x?'Debe ':'Haber ')+fmt(x+y)+' · '+account(n).desc).join('\n')})
}
for(const {name:n,k,sub} of accounts){
 if(k===0&&['No corriente','Corriente'].includes(sub)&&/Bien físico|disponible para consumo|intangible/.test(account(n).desc)){
 for(const [h,via] of [['Banco','por transferencia'],['Proveedores','a crédito a 30 días'],['Capital','como aporte de socios'],['Documentos por pagar LP','con pagaré a 3 años sin cuotas corrientes']])
 post('Se incorpora «'+n+'» por $@ '+via+'.',n,h,'Incorporación · '+h)
 post('Compra de «'+n+'» por $@, 40% por banco y saldo con proveedores a 30 días.',n,'Banco','Compra mixta','Proveedores')
 }
 if(k===5&&['Administración','Ventas','Financiero'].includes(sub)&&!n.includes('Depreciación')){
 for(const [h,via] of [['Banco','por banco'],['Caja','en efectivo'],['Acreedores CP','pendiente con acreedores a 30 días']])
 post('Se devenga y registra «'+n+'» por $@, '+via+'.',n,h,'Gasto · '+h)
 post('Se registra «'+n+'» del mes por $@. Se transfiere el 40% y queda el resto con acreedores CP.',n,'Banco','Gasto mixto','Acreedores CP')
 }
 if(k===3&&sub==='Operacional')for(const [d,via] of [['Banco','por transferencia'],['Caja','en efectivo'],['Clientes','a crédito simple'],['Documentos por cobrar CP','con pagaré a 60 días'],['Anticipos de clientes CP','contra un anticipo previo']])
 post('Reconoce solo el ingreso «'+n+'» ya ganado por $@, '+via+'.',d,n,'Ingreso · '+d)
 if(k===1)for(const [h,via] of [['Banco','transferencia'],['Caja','efectivo']])
 post('Se extinguen $@ de «'+n+'» por '+via+(n.includes('Anticipos')?' al cancelar el contrato':'')+'.',n,h,'Pago de deuda')
}
post('Se deprecia mobiliario de oficina por $@.','Depreciación de oficina','Depreciación acumulada de mobiliario','Depreciación')
post('Se reconoce IDPC corriente pendiente por $@.','Gasto por IDPC','IDPC por pagar','Impuesto')
post('Se cobra a clientes por banco $@.','Banco','Clientes','Cobro')
post('Se recibe anticipo por banco para obra del próximo mes por $@.','Banco','Anticipos de clientes CP','Anticipo')
post('El banco deposita préstamo a 6 meses por $@.','Banco','Préstamos CP','Financiamiento')
export function number(x){
 const s=String(x??'').trim().replace(/^−/,'-').replace(/^(-?)\$\s*/,'$1')
 return /^-?(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(s)?Number(s.replaceAll('.','')):NaN
}
// El estado de una respuesta se calcula sin revelar si es correcta.
const emptyCell=x=>x==null||String(x).trim()===''
export function answerState(q,x){
 if(x==='?')return 'skip'
 if(!Array.isArray(x))return emptyCell(x)?'blank':'answered'
 if(x.flat().every(emptyCell))return 'blank'
 if(x.length!==q.v.length)return 'partial'
 const complete=q.fields?x.every(v=>!emptyCell(v)):
 x.every(row=>Array.isArray(row)&&!emptyCell(row[0])&&!emptyCell(row[1])&&(!emptyCell(row[2])||!emptyCell(row[3])))
 return complete?'answered':'partial'
}
export function check(q,x){
 if(answerState(q,x)!=='answered')return false
 if(q.fields)return Array.isArray(x)&&q.v.every((n,i)=>number(x[i])===n)
 if(Array.isArray(q.v)){
 if(!Array.isArray(x))return false
 const unmatched=x.slice()
 for(const [n,d,h] of q.v){
 const i=unmatched.findIndex(([name,k,a,b])=>canonical(name)===n&&classes[account(n).k]===k&&number(a||'0')===d&&number(b||'0')===h)
 if(i===-1)return false
 unmatched.splice(i,1)
 }
 return unmatched.length===0
 }
 return typeof q.v==='number'?number(x)===q.v:q.v===x
}
const accountKey=name=>String(name).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
export function canonical(name){
 const s=accountKey(name)
 const aliases={'bancos':'Banco','cuenta corriente bancaria':'Banco','mercaderías en stock':'Mercaderías','cuentas por cobrar comerciales':'Clientes','cuentas por pagar comerciales':'Proveedores','capital social':'Capital','equipos computacionales':'Equipos informáticos','crédito bancario cp':'Préstamos CP','créditos bancarios cp':'Préstamos CP','remuneraciones por pagar':'Sueldos por pagar','impuesto de primera categoría por pagar':'IDPC por pagar','costo de venta':'Costo de ventas','materiales en bodega':'Materiales','anticipo de clientes':'Anticipos de clientes CP'}
 return accounts.find(a=>accountKey(a.name)===s)?.name||Object.entries(aliases).find(([alias])=>accountKey(alias)===s)?.[1]||name
}

// Cada escenario pide identificar el recurso, su financiación o el efecto
// económico. Ninguna variante depende de cambiar una cifra.
const scenarios=[]
function situation(p,k,f,e){
 scenarios.push({p,v:classes[k],f,e,opts:classes.slice(0,6),source:'Laboratorio conceptual · Gálvez y Clarke I p. 87 y II pp. 139–140',a:{k}})
}
for(const n of ['hormigón prefabricado','acero','cemento','madera','vidrio','material aislante','cableado','pintura','áridos','cerámica','ladrillos','tuberías','paneles solares','grifería','perfiles de aluminio','placas de yeso','adoquines','tejas','membrana impermeable','malla de refuerzo']){
 for(const [p,k,f,e] of [
 ['Queda en bodega para obras futuras. Clasifica el recurso.',0,'Inventario','Hay existencias controladas y disponibles.'],
 ['Se incorpora a una vivienda propia destinada a la venta y aún sin vender. Clasifica el valor incorporado.',0,'Obra en curso','Se mantiene como inventario hasta la venta.'],
 ['Se consume en obra vendida cuyo ingreso se reconoce hoy. Clasifica el consumo como función del resultado.',4,'Costo de venta','El consumo se asocia directamente con lo vendido.'],
 ['Se factura a 30 días. El comprador recibe el material. Clasifica la deuda del comprador.',1,'Compra a crédito','Se debe transferir dinero al proveedor.'],
 ['El comprador paga por adelantado y aún espera la entrega. Clasifica su derecho.',0,'Anticipo a proveedor','El comprador tiene derecho a bienes o devolución.'],
 ['El vendedor cobra por anticipado sin entregar. Clasifica su obligación.',1,'Anticipo de cliente','El vendedor debe entregar los bienes o devolver el anticipo.'],
 ['El vendedor entrega transfiriendo el control y gana el precio. Clasifica la venta, sin considerar el costo.',3,'Venta','La contraprestación ganada incrementa el resultado.'],
 ['Los socios entregan el material a cambio de nuevas acciones. Clasifica la contrapartida del inventario.',2,'Aporte','El capital aportado aumenta los fondos propios.'],
 ['Se pierde por un daño anormal sin recuperación ni seguro. Clasifica la pérdida en resultados.',5,'Pérdida anormal','No se incorpora al costo normal de una obra.']
 ])situation('Suministro de '+n+'. '+p,k,f,e)
}
for(const n of ['excavadora','grúa','camioneta','motoniveladora','retroexcavadora','estación total','planta de áridos','compactadora','hormigonera','perforadora','cargadora','pavimentadora','impresora industrial','bomba de hormigón','soldadora','fresadora','plataforma elevadora','aplanadora','máquina de corte','generadora eléctrica']){
 for(const [p,k,f,e] of [
 ['Equipo para uso productivo durante años. Clasifica el equipo.',0,'Equipo propio','Se esperan beneficios durante varios períodos.'],
 ['El banco financia la adquisición. Clasifica el principal pendiente.',1,'Financiación','El compromiso de devolver capital constituye deuda.'],
 ['El socio aporta el equipo en la constitución. Clasifica el capital emitido.',2,'Capital','El aporte es una transacción con propietarios.'],
 ['Se arrienda a terceros y se cumple la prestación del mes. Clasifica la renta ganada.',3,'Arriendo','El alquiler devengado genera ingreso.'],
 ['Se usa para un servicio vendido hoy. Clasifica la cuota de depreciación directamente atribuible al servicio en resultados.',4,'Costo del servicio','Corresponde a recursos consumidos para prestar el servicio vendido.'],
 ['Se incurre en una comisión de venta del equipo reconocida inmediatamente en resultados. Clasifica la comisión comercial.',5,'Comercialización','Es un gasto de venta del período.']
 ])situation('Equipo de obra · '+n+'. '+p,k,f,e)
}
export const classification=scenarios
