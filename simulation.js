import {account,classes,number,canonical} from './ledger.js'

export const stations=['Banco','Excavadora','Bodega','Vivienda','Cuadrilla','Cliente','Oficina']
export const journalCases=[]
// Montos firmados en miles de pesos. Positivo = Debe, negativo = Haber.
function entry(zone,title,prompt,why,...lines){
 const rows=lines.map(([name,value])=>[name,Math.max(0,value*1000),Math.max(0,-value*1000)])
 journalCases.push({zone,title,prompt,why,rows})
}
entry(0,'Aporte inicial','Los socios depositan $8.000.000 en el banco de la empresa como capital.','Entra dinero y crece la participación de los socios. El aporte no es una venta.',['Banco',8000],['Capital',-8000])
entry(0,'Préstamo recibido','El banco deposita un préstamo de $6.000.000 a seis meses.','También entra dinero, pero esta vez hay que devolverlo. Reconoce la deuda de corto plazo.',['Banco',6000],['Préstamos CP',-6000])
entry(0,'Devolver el principal','Transfiere $900.000 para amortizar exclusivamente el principal del préstamo de corto plazo.','Bajan la deuda y el dinero disponible. El pago de principal no es gasto.',['Préstamos CP',900],['Banco',-900])
entry(0,'Crear caja chica','Retira $120.000 del banco para constituir la caja chica de la obra.','El dinero cambia de ubicación. Una cuenta de activo aumenta y otra disminuye.',['Caja chica',120],['Banco',-120])
entry(0,'Interés devengado','Se generan $85.000 de intereses del préstamo este mes, aún sin pagar. Reconócelos como gasto.','El gasto corresponde al mes aunque Banco todavía no cambie.',['Intereses gasto',85],['Intereses por pagar',-85])
entry(0,'Pagar intereses registrados','Paga por transferencia $85.000 de intereses que ya estaban registrados como deuda.','El gasto ya se reconoció. Ahora se cancela la obligación.',['Intereses por pagar',85],['Banco',-85])
entry(0,'Cuota con interés','Transfiere $540.000 por una cuota de préstamo CP. Incluye $40.000 de interés del período aún sin registrar.','El capital devuelto es $540.000 − $40.000. Solo el interés constituye gasto.',['Préstamos CP',500],['Intereses gasto',40],['Banco',-540])
entry(0,'Reclasificar vencimientos','De un préstamo LP, $2.000.000 vencen dentro de seis meses. Traspasa esa parte a Cuotas corrientes de deuda.','Cambia la clasificación de la deuda. No hubo pago.',['Préstamos LP',2000],['Cuotas corrientes de deuda',-2000])

entry(1,'Excavadora al contado','Adquiere una excavadora para uso propio por $18.000.000 mediante transferencia. Usa Excavadoras.','La máquina prestará servicios futuros. El activo sustituye al dinero entregado.',['Excavadoras',18000],['Banco',-18000])
entry(1,'Compra a crédito','Recibe una excavadora de $18.000.000 a 90 días con el proveedor.','La empresa controla el equipo desde la entrega y aún debe el precio.',['Excavadoras',18000],['Proveedores',-18000])
entry(1,'Financiamiento parcial','Una excavadora cuesta $60.000.000. Transfiere $20.000.000 y deja el resto a 90 días con el proveedor.','El cargo es por el precio completo. El Haber se reparte entre el pago y los $40.000.000 pendientes.',['Excavadoras',60000],['Banco',-20000],['Proveedores',-40000])
entry(1,'Transporte inicial','Paga por banco $350.000 para trasladar una excavadora nueva al punto donde comenzará a operar. Capitaliza el flete.','El traslado inicial necesario aumenta el costo de la excavadora.',['Excavadoras',350],['Banco',-350])
entry(1,'Aporte en especie','Un socio aporta una excavadora valorizada en $25.000.000 como capital.','La empresa recibe equipo en lugar de efectivo. No nace una deuda.',['Excavadoras',25000],['Capital',-25000])
entry(1,'Abono al proveedor','Paga por banco $4.500.000 de la factura pendiente de la excavadora.','La excavadora ya fue activada. Solo cambian Banco y Proveedores.',['Proveedores',4500],['Banco',-4500])
entry(1,'Depreciación productiva','La cuota de depreciación de la excavadora es $700.000 y corresponde íntegramente a una vivienda propia en curso para venta.','El uso se incorpora a la obra en curso. La correctora de maquinaria acumula la depreciación sin salida de dinero.',['Obras en curso para venta',700],['Depreciación acumulada de maquinaria',-700])
entry(1,'Venta del equipo','Vende una máquina por transferencia de $9.000.000. En Maquinaria figura a $12.000.000 y lleva $5.000.000 depreciados.','El valor libro es $7.000.000. Da de baja el costo y su correctora. La diferencia de $2.000.000 es ganancia.',['Banco',9000],['Depreciación acumulada de maquinaria',5000],['Maquinaria',-12000],['Ganancia en venta de equipos',-2000])

entry(2,'Comprar para bodega','Compra materiales por $3.200.000 y transfiere todo el precio. Se almacenan sin utilizar.','Los materiales siguen disponibles. Todavía no hay costo de venta.',['Materiales',3200],['Banco',-3200])
entry(2,'Cemento a plazo','Recibe cemento para bodega por $800.000 a crédito del proveedor. Usa Cemento en bodega.','Aumentan el stock y la obligación con el vendedor.',['Cemento en bodega',800],['Proveedores',-800])
entry(2,'Devolver cemento','Devuelve al proveedor $150.000 de cemento defectuoso almacenado y aún pendiente de pago.','Se revierte parte de la compra. Bajan la obligación y el inventario.',['Proveedores',150],['Cemento en bodega',-150])
entry(2,'Reservar materiales','Anticipa por banco $600.000 al proveedor por una entrega del mes siguiente.','Aún no hay materiales. Se adquiere el derecho a recibirlos.',['Anticipo a proveedores',600],['Banco',-600])
entry(2,'Recibir con anticipo','Recibe materiales por $2.000.000. Aplica un anticipo de $600.000 y queda debiendo el resto al proveedor.','Se extingue el derecho anticipado y solo quedan $1.400.000 por pagar.',['Materiales',2000],['Anticipo a proveedores',-600],['Proveedores',-1400])
entry(2,'Compra con pagaré','Compra acero para bodega por $1.900.000 contra un pagaré a 60 días.','El pagaré origina un documento por pagar a corto plazo.',['Acero en bodega',1900],['Documentos por pagar CP',-1900])
entry(2,'Consumir en obra vendida','Registra $950.000 de materiales consumidos directamente en una obra ya entregada y vendida. Usa la cuenta específica de materiales consumidos.','El inventario se transforma en costo de la venta reconocida.',['Materiales consumidos en obra vendida',950],['Materiales',-950])
entry(2,'Devolver sobrantes','Reingresan a bodega $260.000 de materiales sin usar que se habían cargado a una vivienda en curso para venta.','El costo sale de la vivienda en proceso y vuelve a materiales disponibles.',['Materiales',260],['Obras en curso para venta',-260])

entry(3,'Terreno para desarrollar','Compra por banco un terreno por $28.000.000 destinado a reventa dentro del giro.','El destino es la venta. El terreno forma parte del inventario.',['Terrenos para venta',28000],['Banco',-28000])
entry(3,'Incorporar materiales','Se instalan materiales de $7.500.000 en una vivienda propia en curso para venta.','Cambia la forma del inventario. No se ha vendido la vivienda.',['Obras en curso para venta',7500],['Materiales',-7500])
entry(3,'Subcontrato pendiente','Un proveedor ejecuta instalaciones por $3.500.000 en una vivienda propia en construcción para la venta. Se acepta la factura a 30 días.','El trabajo aumenta el costo de producción y se adeuda al proveedor.',['Obras en curso para venta',3500],['Proveedores',-3500])
entry(3,'Vivienda terminada','La obra propia para venta se termina con un costo acumulado de $48.000.000. Traspásala a Productos terminados.','Terminar la construcción cambia su etapa. Todavía no se vende.',['Productos terminados',48000],['Obras en curso para venta',-48000])
entry(3,'Costo de la entrega','La vivienda terminada se entrega al comprador. Registra solo la salida de Productos terminados por su costo de $48.000.000.','El costo de ventas se reconoce cuando se entrega la vivienda vendida.',['Costo de ventas',48000],['Productos terminados',-48000])
entry(3,'Obra ejecutada a crédito','Una constructora cumple un contrato por $36.000.000. Se reconoce el ingreso por construcción y el cliente pagará en 30 días. Registra solo el ingreso.','El trabajo ya se ganó y existe un derecho de cobro.',['Clientes',36000],['Ingresos por construcción',-36000])
entry(3,'Compra para sede propia','Compra un edificio terminado de $80.000.000 para sede permanente. Transfiere $30.000.000 y firma hipoteca a largo plazo por el resto.','Se registra un edificio para uso propio. La hipoteca cubre $50.000.000.',['Edificios',80000],['Banco',-30000],['Hipotecas por pagar LP',-50000])
entry(3,'Doble efecto de la venta','Entrega una vivienda terminada por $65.000.000 cobrados por banco. Costó $44.000.000. Registra venta y costo juntos.','El cobro y la venta se registran al precio. La salida del inventario y su costo se registran al costo histórico.',['Banco',65000],['Costo de ventas',44000],['Ventas',-65000],['Productos terminados',-44000])

entry(4,'Trabajo directo','Se deben $4.200.000 a la cuadrilla por trabajo directo en una vivienda propia en curso para venta.','Los sueldos se incorporan al costo del inventario y quedan pendientes.',['Obras en curso para venta',4200],['Sueldos por pagar',-4200])
entry(4,'Liquidar sueldos','Transfiere $4.200.000 de sueldos ya registrados como deuda.','El pago cancela la deuda con los trabajadores. No vuelvas a reconocer el trabajo.',['Sueldos por pagar',4200],['Banco',-4200])
entry(4,'Sueldo administrativo','El administrador gana $1.500.000 este mes. Queda todo pendiente de pago.','La administración se lleva a gastos del mes y se registra la deuda.',['Sueldos administrativos',1500],['Sueldos por pagar',-1500])
entry(4,'Trabajo en obra vendida','Paga por banco $2.300.000 de mano de obra directa de una obra vendida, sin registro previo. Usa la cuenta específica de mano de obra.','El servicio se relaciona con una venta ya reconocida.',['Mano de obra de obra vendida',2300],['Banco',-2300])
entry(4,'Préstamo al trabajador','Entrega por banco un préstamo recuperable de $400.000 a un trabajador, a devolver en dos meses.','La empresa adquiere el derecho a cobrar. No es una remuneración.',['Préstamos al personal CP',400],['Banco',-400])
entry(4,'Reintegro en efectivo','Un trabajador devuelve en efectivo $100.000 de un préstamo de corto plazo recibido de la empresa.','Aumenta Caja y baja el derecho de cobro al trabajador.',['Caja',100],['Préstamos al personal CP',-100])
entry(4,'Pago parcial del sueldo','Reconoce sueldos administrativos de $2.000.000. Transfiere $1.600.000 y deja pendiente el saldo.','El gasto es el total devengado. La parte aún impaga es $400.000.',['Sueldos administrativos',2000],['Banco',-1600],['Sueldos por pagar',-400])
entry(4,'Remuneraciones de dos áreas','Transfiere sueldos aún no registrados. Corresponden $900.000 a administración y $600.000 a vendedores.','Separa las funciones de ambos gastos. El banco disminuye por la suma de las transferencias.',['Sueldos administrativos',900],['Sueldos de vendedores',600],['Banco',-1500])

entry(5,'Anticipo recibido','Recibe $5.000.000 por banco de un cliente por trabajo que se hará el próximo mes.','Existe una obligación de cumplir con el cliente. Todavía no hay un ingreso ganado.',['Banco',5000],['Anticipos de clientes CP',-5000])
entry(5,'Aplicar un anticipo','Se presta el servicio acordado por $5.000.000, cubierto totalmente por un anticipo registrado.','Al cumplir se extingue la obligación y se reconoce el servicio ganado.',['Anticipos de clientes CP',5000],['Servicios prestados',-5000])
entry(5,'Cancelar un encargo','Devuelve por banco $1.200.000 de anticipo al cancelar un contrato aún sin ejecutar.','Desaparece la obligación al devolver el dinero. No se genera gasto.',['Anticipos de clientes CP',1200],['Banco',-1200])
entry(5,'Cobro de factura','El cliente transfiere $3.100.000 por una factura ya registrada a su nombre.','El ingreso se registró antes. Ahora disminuye la cuenta por cobrar.',['Banco',3100],['Clientes',-3100])
entry(5,'Documentar una deuda','El cliente reemplaza su deuda simple de $2.400.000 por un pagaré a 60 días.','El derecho de cobro pasa de Clientes a Documentos por cobrar. Aún no se ha cobrado.',['Documentos por cobrar CP',2400],['Clientes',-2400])
entry(5,'Venta con pago mixto','Reconoce solo la venta de $12.000.000 ya entregada. El cliente transfiere $5.000.000 y pagará el resto en 30 días.','El precio se reparte entre el dinero cobrado y el derecho por $7.000.000.',['Banco',5000],['Clientes',7000],['Ventas',-12000])
entry(5,'Entrega con saldo','Reconoce ingresos por construcción de $30.000.000 al entregar la obra. Aplica el anticipo de $8.000.000 y cobra el resto por banco.','El anticipo se carga porque disminuye el pasivo. Los $22.000.000 restantes entran al banco.',['Anticipos de clientes CP',8000],['Banco',22000],['Ingresos por construcción',-30000])
entry(5,'Cobro con interés','Un cliente paga por banco $3.000.000 de deuda más $90.000 de interés ganado hoy sin registrar.','El banco recibe ambos montos. Solo los intereses generan un ingreso nuevo.',['Banco',3090],['Clientes',-3000],['Intereses ganados',-90])

entry(6,'Arriendo del mes','Transfiere $650.000 por el arriendo de oficina del mes, aún sin registrar.','El servicio ya fue consumido. Se reconoce el gasto y la salida de dinero.',['Arriendo de oficina',650],['Banco',-650])
entry(6,'Seguro por adelantado','Paga por banco $1.200.000 por doce meses de seguro que comienzan mañana.','Todavía se tiene derecho a toda la cobertura futura.',['Seguros anticipados CP',1200],['Banco',-1200])
entry(6,'Consumir cobertura','Transcurre un mes de un seguro anual anticipado de $1.200.000 con cobertura uniforme.','Se reconoce un doceavo como gasto y baja el activo pagado por adelantado.',['Seguro del período',100],['Seguros anticipados CP',-100])
entry(6,'Luz pendiente','La oficina consume $85.000 de electricidad este mes. La factura se pagará el próximo. Usa Servicios por pagar.','El gasto se reconoce por el consumo y queda una obligación.',['Electricidad de oficina',85],['Servicios por pagar',-85])
entry(6,'Muebles de oficina','Compra mobiliario duradero por $2.200.000 mediante transferencia.','El mobiliario se usa durante varios ejercicios. Aumenta un activo y disminuye otro.',['Mobiliario',2200],['Banco',-2200])
entry(6,'Depreciación de oficina','Registra la depreciación mensual del mobiliario administrativo por $75.000.','El gasto del mes se carga y la correctora se abona. No se paga dinero.',['Depreciación de oficina',75],['Depreciación acumulada de mobiliario',-75])
entry(6,'Comisión bancaria','El banco descuenta $18.000 de comisiones por mantenimiento de la cuenta.','Se reconoce el gasto financiero cobrado directamente por el banco.',['Comisiones bancarias',18],['Banco',-18])
entry(6,'Reparto de utilidades','Se declaran dividendos exigibles por $3.000.000 con cargo a utilidades retenidas. Se pagarán en un mes.','La distribución reduce patrimonio y crea una deuda con los socios. No es un gasto.',['Utilidades retenidas',3000],['Dividendos por pagar',-3000])

export function explainLine([name,d,h]){
 const a=account(name)
 return classes[a.k]+' · '+a.desc+' · '+(a.debit===!!d?'aumenta':'disminuye')+' al '+(d?'Debe':'Haber')
}
export function postingError(item,input){
 if(input.length!==item.rows.length)return 'Revisa el número de filas.'
 const used=new Set()
 for(const [i,[name,kind,d,h]] of input.entries()){
 const key=canonical(name)
 const expected=item.rows.find(r=>r[0]===key)
 const prefix='Fila '+(i+1)+' · '
 if(!expected||used.has(key))return prefix+'Revisa la cuenta seleccionada y evita repetir cuentas.'
 used.add(key)
 if(kind!==classes[account(key).k])return prefix+'Revisa la clasificación de '+key+'. '+account(key).desc+'.'
 const debit=number(d||'0'),credit=number(h||'0')
 if(!Number.isFinite(debit)||!Number.isFinite(credit)||debit<0||credit<0)return prefix+'Usa pesos enteros positivos.'
 if(!!debit!==!!expected[1]||!!credit!==!!expected[2])return prefix+'Revisa el lado del movimiento. '+key+' '+(account(key).debit===!!expected[1]?'aumenta':'disminuye')+' en esta operación. Las cuentas de este tipo aumentan al '+account(key).side+'. Usa una sola columna.'
 if(debit!==expected[1]||credit!==expected[2])return prefix+'El lado es correcto. Revisa el monto.'
 }
 return ''
}

// Índices estables para conservar el progreso de los 56 ejercicios originales.
const operation=(id,prompt,why,...amounts)=>{
 const base=journalCases[id]
 return {...base,prompt,why,rows:base.rows.map(([name],i)=>[name,Math.max(0,amounts[i]*1000),Math.max(0,-amounts[i]*1000)])}
}
function sequence(title,...parts){
 const steps=parts.map(x=>typeof x==='number'?journalCases[x]:x)
 journalCases.push({title,steps,zone:stations.indexOf(steps.length+' asientos')})
}
stations.push('3 asientos','4 asientos','5 asientos')
const contribution=operation(0,'Los socios aportan $40.000.000 a la cuenta bancaria como capital.','El aporte aumenta Banco y Capital por igual.',40000,-40000)
const equipment=operation(10,'Compra una excavadora por $30.000.000. Transfiere el 40 % y deja el resto a crédito con el proveedor.','El 40 % son $12.000.000. La deuda por el 60 % restante es de $18.000.000.',30000,-12000,-18000)
const installment=operation(13,'Paga por banco la mitad de lo que aún debe al proveedor de la excavadora.','La deuda era $18.000.000. El pago de $9.000.000 reduce tanto la deuda como Banco.',9000,-9000)
const payroll=operation(33,'Transfiere el saldo completo de los sueldos pendientes.','El saldo es $2.000.000 menos $1.600.000. El gasto ya se reconoció.',400,-400)
const materials=operation(25,'Se incorpora el 75 % de los materiales recibidos a una vivienda en construcción para venta.','El 75 % de $2.000.000 pasa de bodega a obra en curso. Quedan $500.000 en materiales.',1500,-1500)
const settle=operation(13,'Liquida por banco el saldo pendiente con el proveedor de materiales.','Al precio de $2.000.000 se le restan $600.000 ya anticipados.',1400,-1400)
const collection=operation(43,'El cliente paga por transferencia un tercio de la factura.','Un tercio de $36.000.000 son $12.000.000. El cobro reduce Clientes sin generar otro ingreso.',12000,-12000)
const note=operation(44,'El cliente firma un pagaré a 90 días por todo el saldo impago.','Los $24.000.000 restantes cambian de Clientes a Documentos por cobrar CP.',24000,-24000)
const delivery=operation(46,'Entrega la obra contratada por $20.000.000. Aplica el anticipo recibido y cobra el saldo por banco. Registra solo el ingreso y su cobro.','Se cancela el pasivo de $5.000.000 y entran $15.000.000 al banco. El ingreso es el precio completo.',5000,15000,-20000)
const dividend={title:'Pago de dividendos',prompt:'Un mes después se transfieren todos los dividendos declarados.',why:'Al declarar se redujeron las utilidades retenidas. Ahora se extingue la deuda y sale dinero del banco.',rows:[['Dividendos por pagar',3000000,0],['Banco',0,3000000]]}
sequence('Maquinaria con pie y abono',contribution,equipment,installment)
sequence('Financiamiento y primera cuota',0,1,6)
sequence('Apertura y primera nómina',0,38,payroll)
sequence('Capital en especie y producción',12,32,14)
sequence('Servicio pagado por adelantado',0,40,41)
sequence('Capital y sede hipotecada',contribution,30,51)
sequence('Construcción con materiales anticipados',0,19,20,materials)
sequence('Compra y habilitación de equipo',contribution,9,11,13)
sequence('Trabajo directo y pago',0,26,32,33)
sequence('Contrato con anticipo y remuneraciones',0,40,38,delivery)
sequence('Factura y pagaré con financiamiento inicial',0,1,29,collection,note)
sequence('Liquidación de materiales',0,19,20,settle,materials)
sequence('Intereses y amortización',0,1,4,5,2)
sequence('Sede y cobertura anual',contribution,30,49,50,51)
sequence('Equipo listo para producir',contribution,equipment,11,installment,14)
sequence('Empresa con utilidades retenidas previas suficientes',0,55,dividend,38,payroll)
