import {formulas,examples,reverseCases} from './formulas.js'
import {chapter} from './course.js'
import {fmt,number,classes,account,canonical} from './ledger.js'
import {theoryPairs} from './theory.js'
import {concepts} from './concepts.js'

// Concepto y explicación de cada alternativa incorrecta, según el orden de la ficha.
const formulaGuides=`El resultado antes del impuesto mide lo que ganó o perdió la empresa después de cubrir sus costos y gastos.|Sumaste los gastos como si fueran ingresos.|Los costos consumen parte del ingreso. Sumarlos aumenta artificialmente la utilidad.|Falta restar el costo de lo vendido.
Un pago provisional mensual (PPM) es dinero que la empresa adelanta al fisco a cuenta del impuesto anual.|Dividir por la tasa sirve para recuperar la base cuando conoces el anticipo.|La tasa anual calcula el impuesto sobre la renta. El anticipo tiene su propia tasa mensual.|El complemento de la tasa mide la parte de la base que queda tras el anticipo.
La renta líquida imponible (RLI) es la base tributaria. Un agregado devuelve a la base un gasto que se restó indebidamente. Una deducción rebaja un importe que la ley permite excluir.|Invertiste los dos ajustes. El agregado aumenta y la deducción disminuye la base.|Sumaste una deducción que debía reducir la base.|Restaste el agregado aunque su función es recuperar una rebaja.
Una deducción es la rebaja que explica cuánto baja la base desde el resultado ajustado por agregados hasta la RLI.|La diferencia quedó con el signo contrario.|El agregado aumenta la cifra desde la que mides la rebaja.|Empieza con el resultado más los agregados. La RLI es lo que queda al final.
La depreciación distribuye el costo del bien en el tiempo. Para fines fiscales se revierte la cuota contable ya descontada y se aplica la cuota tributaria.|El orden elegido da el signo opuesto al ajuste que debes sumar.|Sumar ambas cuotas elimina también la rebaja fiscal permitida.|La cuota contable ya redujo la utilidad. Primero debes revertirla.
El Impuesto de Primera Categoría (IDPC) grava rentas empresariales y del capital. En este ejercicio, la renta líquida imponible (RLI) es la base después de los ajustes tributarios. Máx(0, RLI) toma la RLI si es positiva y usa cero si hay pérdida.|Aplicaste la tasa a las ventas. Falta considerar costos, gastos y ajustes para obtener la renta afecta.|Dividir sirve para reconstruir la base a partir del impuesto. Aquí ya conoces la base.|Con 1 − tasa calculaste la parte de la base que queda después del impuesto. A una tasa supuesta de 25 %, tu fórmula deja el 75 %, mientras que el impuesto corresponde al 25 %.
El IDPC es el impuesto anual determinado. Los pagos provisionales mensuales (PPM) son anticipos ya entregados. El saldo por pagar mide cuánto falta para cubrir el impuesto.|Invertiste la resta y calculaste el saldo a favor, es decir, lo pagado de más.|Sumaste los anticipos a la deuda aunque ya cubrieron parte de ella.|Elegiste el impuesto completo. Eso haría pagar de nuevo la parte cubierta con anticipos.
Un saldo a favor es lo que la empresa adelantó de más. Compara sus pagos provisionales mensuales (PPM) con el Impuesto de Primera Categoría (IDPC) determinado para el año.|Invertiste la resta. IDPC menos PPM mide cuánto falta pagar. Para medir cuánto adelantaste de más, empieza por lo que ya pagaste.|Sumaste el impuesto a los anticipos. Parte de esos anticipos se usa para cubrir el impuesto.|Tomaste todos los anticipos como excedente sin reservar la parte que cubre el impuesto.
El patrimonio es la parte de los activos que corresponde a los propietarios después de cubrir todas las obligaciones.|La resta quedó invertida. Empieza por los recursos disponibles.|Sumar las deudas las atribuye a los dueños.|También debes restar las deudas de largo plazo.
La porción no corriente es la deuda que queda después de separar los vencimientos de corto plazo.|Restaste el total a una de sus partes.|La porción corriente ya está incluida en el total.|Incluiste también los vencimientos cercanos.
El crédito del proveedor financia solo la parte del precio que quedó pendiente.|El pago inicial se descuenta del precio, en ese orden.|El pie cubre parte del precio. Sumarlos duplica esa parte.|Incluiste lo que ya se pagó.
El saldo deudor es el exceso de cargos al Debe sobre abonos al Haber.|El orden elegido corresponde al cálculo del saldo acreedor.|Sumaste movimientos opuestos en vez de compensarlos.|Ignoraste los abonos que reducen el saldo.
El saldo acreedor es el exceso de abonos al Haber sobre cargos al Debe.|Calculaste la diferencia en sentido deudor.|La suma mide movimiento total y pierde el efecto de los cargos.|Falta descontar los movimientos del Debe.
La partida doble exige que el total del Haber iguale al Debe. Un abono es un importe anotado al Haber.|Empieza por el total que debes alcanzar.|Los abonos conocidos ya cubren parte del total.|Volverías a registrar los abonos existentes.
El anticipo de un cliente crea una obligación de entregar bienes o prestar servicios. Al cumplir, disminuye el pasivo.|Restaste el anticipo completo a la parte aplicada.|Lo aplicado reduce la obligación pendiente.|Elegiste la parte ya cumplida.
El seguro pagado por adelantado es un activo mientras exista cobertura futura. La parte consumida pasa a gasto.|La cobertura consumida reduce el activo.|Resta el consumo al pago original.|El gasto mide la cobertura usada. Se pregunta por la futura.
El pasivo representa las obligaciones con terceros. El activo se financia con pasivo y patrimonio.|Los recursos totales son el punto de partida de la resta.|El activo ya contiene la parte financiada por los dueños.|El patrimonio incluye también utilidades acumuladas y otras partidas.
La utilidad bruta mide lo que queda de las ventas después de cubrir el costo de los bienes vendidos.|Restaste gastos de administración y omitiste el costo vendido.|Sumar el costo aumenta el margen en lugar de reducirlo.|Descontaste administración antes de llegar al resultado operacional.
El resultado operacional mide el desempeño de la actividad principal después de los gastos de administración y ventas.|Sumaste gastos que reducen el margen.|Restaste intereses financieros y omitiste gastos de operación.|Incluiste intereses que en este esquema se descuentan después.
La utilidad neta refleja el resultado después del gasto por impuesto del año. El momento del pago puede ser distinto.|Sumar el gasto sirve para volver desde la utilidad neta al resultado previo.|Los PPM son anticipos de dinero. Pueden diferir del gasto anual.|La deuda pendiente ya descuenta anticipos. El gasto corresponde al impuesto completo del período.
La depreciación lineal reparte el costo que se espera consumir en cuotas anuales iguales. El residual es la parte que se espera recuperar al final.|Sin paréntesis dividiste solo el residual. Primero calcula el importe depreciable.|El residual se recupera al final y se excluye de lo que se consume.|Repartiste el costo completo como si el residual fuera cero.
El valor libro mide cuánto costo del activo queda registrado tras descontar todo el desgaste reconocido hasta la fecha.|Solo consideraste el último año y omitiste las cuotas previas.|La depreciación acumulada reduce el valor registrado.|La cuota actual ya forma parte de la depreciación acumulada al cierre.
El patrimonio cambia con los aportes, las ganancias o pérdidas y las distribuciones a los propietarios.|El resultado se suma con su signo. Si es pérdida, ya viene negativo.|Los dividendos distribuyen patrimonio y lo reducen.|Olvidaste los aportes realizados por los socios.
El inventario final mide el costo de las unidades que quedan. Las compras incorporan bienes y las ventas retiran unidades a su costo.|Restaste el precio de venta, que incluye margen. El inventario se descarga al costo.|Invertiste entradas y salidas de bodega.|Sumaste bienes vendidos que ya salieron del inventario.`.split('\n').map(line=>line.split('|'))

const memoryRules=[
 'Distingue lo ganado por la actividad de los aportes, préstamos y distribuciones de los dueños.',
 'Antes de usar una tasa, identifica el régimen, el año y la base sobre la que se aplica.',
 'Primero ajusta la utilidad para llegar a la base. Después aplica la tasa y al final descuenta los anticipos.',
 'Comprueba si la partida ya estaba en la utilidad. Revierte solo lo que corresponda ajustar.',
 'Separa tres cantidades. El impuesto generado, lo anticipado y la diferencia pendiente.',
 'Pregunta qué controla la empresa, qué debe y qué pertenece a los socios.',
 'Revisa para qué se usará el bien y cuándo se cobrará o pagará la partida.',
 'Identifica el recurso o la obligación desde el punto de vista de la empresa.',
 'Los activos y gastos aumentan al Debe. Los pasivos, el patrimonio y los ingresos aumentan al Haber.',
 'Distingue la fecha en que se gana o consume algo de la fecha en que se mueve el dinero.',
 'El balance es una fotografía a una fecha. Activo = Pasivo + Patrimonio.',
 'El resultado mide lo ganado y consumido durante el período. Un cobro puede corresponder a una venta anterior.',
 'La cuota mide un período. La depreciación acumulada reúne todas las cuotas hasta la fecha.',
 'El resultado del ejercicio modifica el patrimonio. Evita sumar dos veces la misma utilidad.',
 'Comprueba el saldo final sumando las entradas al inicial y restando las salidas.'
]
const taxBridge={
 concept:'La renta líquida imponible (RLI) es la base sobre la que se calcula el Impuesto de Primera Categoría (IDPC). Una deducción reduce esa base. Un pago provisional mensual (PPM) es dinero que la empresa ya adelantó al fisco.',
 example:'Si la utilidad es $1.000.000 y hay una deducción de $200.000, la RLI queda en $800.000. Al 25 % supuesto, el IDPC es $200.000. Con $50.000 ya anticipados quedan $150.000 por pagar.',
 rule:'La deducción se resta antes de aplicar la tasa. El PPM se descuenta después de calcular el impuesto.'
}
function answerGap(q,x){
 if(q.fields&&Array.isArray(x)){
 const errors=q.fields.flatMap((field,i)=>number(x[i])===q.v[i]?[]:[field+' debería ser '+fmt(q.v[i])])
 return errors.join('. ')
 }
 if(Array.isArray(q.v)&&Array.isArray(x)){
 for(const [name,d,h] of q.v){
 const row=x.find(r=>canonical(r[0]||'')===name)
 if(!row)return 'Falta identificar la cuenta '+name+'.'
 const kind=classes[account(name).k]
 if(row[1]!==kind)return name+' pertenece a la categoría '+kind+'.'
 if(number(row[2]||0)!==d||number(row[3]||0)!==h)return name+' debe registrar '+fmt(d||h)+' en el '+(d?'Debe':'Haber')+'.'
 }
 }
 if(typeof q.v==='number'){
 const gap=number(x)-q.v
 if(!Number.isFinite(gap))return 'Escribe el resultado en pesos enteros.'
 if(gap)return 'Tu resultado quedó '+fmt(Math.abs(gap))+' '+(gap>0?'por encima':'por debajo')+' del valor correcto.'
 }
 return ''
}

function formulaFeedback(q,x){
 const id=q.formula,f=formulas[id],guide=formulaGuides[id]
 const reverse=q.reserved||Number(q.id.split('-')[1])>=3
 const [scenario,value,steps]=reverseCases[id]
 let mistake=answerGap(q,x)
 let example=examples[id],rule=f.tip
 if(reverse){
 if(q.opts&&q.opts.includes(x)&&x!==q.v)mistake='Con «'+x+'» no se recupera el dato pedido. Parte de '+f.name+' = '+f.rule+'. Para aislar la incógnita, '+f.inverse+'.'
 example=scenario+' '+steps+' = '+value+'.'
 rule='Comprueba el despeje sustituyendo el resultado en la igualdad original.'
 }else{
 const wrong=f.wrong.indexOf(x)
 if(wrong>=0)mistake=guide[wrong+1]
 if(id===5){
 example='Con RLI de $1.000.000 y tasa supuesta del 25 %, el impuesto es $1.000.000 × 0,25 = $250.000. Quedan $750.000 de esa base. Si la RLI fuera −$100.000, se usaría cero y el impuesto sería $0.'
 rule='La tasa mide la parte que corresponde al impuesto. Su complemento, 1 − tasa, mide la parte restante.'
 }
 if(id===6||id===7){
 example='Con $1.000.000 en PPM y $800.000 de IDPC, adelantaste $1.000.000 − $800.000 = $200.000 de más. El saldo por pagar es $0. Si intercambias los montos, debes $200.000 y el saldo a favor es $0.'
 rule='A favor = Máx(0, PPM − IDPC). Por pagar = Máx(0, IDPC − PPM). Máx deja el saldo en cero si la resta es negativa.'
 }
 }
 return {mistake,concept:guide[0],method:(reverse?f.inverse:f.name+' = '+f.rule)+(q.t===0?'':'. '+(reverse?steps+' = '+value:f.work+' = '+f.result)),example:q.t===0?example:'',rule}
}

export function explainResponse(q,x){
 if(q.criterion)return {mistake:q.errors[x],method:q.e,rule:q.criterion}
 if(q.intro)return {method:q.e}
 if(q.formula!=null)return formulaFeedback(q,x)
 let mistake=answerGap(q,x)
 const section=chapter(q)
 const topic=concepts[q.m]?.find(c=>c[1]===q.f)
 const chosen=concepts[q.m]?.find(c=>c[1]===x||c[2]===x)
 if(chosen&&chosen!==topic&&x!==q.v)mistake=taxDefinitions[chosen[1]]??(chosen[1]+' · '+chosen[2]+'.')
 if(q.f==='RLI'&&/PPM/.test(q.opts?.join(' '))){
 const why={'Un PPM imputable':'El anticipo que elegiste reduce lo que queda por pagar. La base ya se calculó antes de usarlo.','Una deducción tributaria procedente':'Esa rebaja modifica la renta afecta antes de calcular el impuesto. Aquí se pide descontar dinero ya pagado.','Un retiro de utilidades':'Un retiro distribuye ganancias a los socios. No constituye un gasto deducible ni un anticipo al fisco.','Una amortización de capital de un préstamo':'Devolver capital cancela una deuda con el banco. No reduce la renta ni adelanta impuestos.'}
 return {...taxBridge,mistake:x===q.v?'':why[x],method:q.e}
 }
 if(q.f==='Devengo del impuesto'){
 return {mistake:x&&x!=='?'&&x!==q.v?'La fecha elegida no corresponde al hecho preguntado. Identifica si se pide reconocer el gasto o registrar la salida de dinero.':'',concept:'Devengar el impuesto significa reconocer el gasto en el ejercicio que generó la obligación, aunque el dinero salga después.',method:q.e,example:'Si en diciembre se generan $250.000 de impuesto sin anticipos, se reconoce ese gasto y una deuda de $250.000. En abril se cancela la deuda contra Banco. El gasto ya se registró en diciembre.',rule:'El gasto sigue a la obligación. Banco sigue al pago.'}
 }
 if(topic&&q.t===1){
 const method=theoryPairs[q.m][concepts[q.m].indexOf(topic)][6]
 return {mistake,concept:taxDefinitions[q.f]??topic[1]+' · '+topic[2]+'.',method,rule:memoryRules[section]}
 }
 if(q.m===0&&taxDefinitions[q.f]){
 const exampleId={'Tasa de anticipo':1,'PPM':1,'Tasa de IDPC':5,'Agregado':2,'Deducción':2,'Conciliación tributaria':2,'Impuesto por pagar':6,'Saldo a favor':7,'Impuesto determinado':5,'Diferencia tributaria':4}[q.f]
 return {mistake,concept:taxDefinitions[q.f],method:q.e,example:q.t===0?examples[exampleId]:undefined,rule:memoryRules[section]}
 }
 const related=topic&&topic[2]&&!q.e.includes(topic[2])?topic[1]+' · '+topic[2]+'.':''
 return {mistake,concept:related,method:q.e,rule:memoryRules[section]}
}

const taxDefinitions={
 'Renta generada':'La empresa genera renta al obtener ganancias de su actividad. En el régimen general puede tributar por ellas aunque los socios dejen el dinero en la empresa.',
 'Retiro efectivo':'Un retiro es la entrega de utilidades a los dueños. El reparto y la generación de renta son hechos distintos.',
 'PPM':formulaGuides[1][0],
 'Saldo a favor':formulaGuides[7][0],
 'Impuesto por pagar':formulaGuides[6][0],
 'Devengo del impuesto':'El impuesto se reconoce en el ejercicio que genera la obligación, aunque se pague más adelante.',
 'Año comercial':'El año comercial es el período en que se obtiene la renta. En la declaración anual habitual, las rentas de 2025 se declaran en el año tributario 2026.',
 'Tasa de anticipo':'Es el porcentaje que se aplica a la base mensual para adelantar parte del impuesto anual.',
 'Tasa de IDPC':'Es el porcentaje de la renta imponible positiva que corresponde al impuesto de la empresa. Depende del régimen y del año.',
 'Impuesto determinado':'Es el impuesto que resulta de aplicar la tasa a la base afecta, antes de descontar los pagos provisionales.',
 'Agregado':'Si un gasto redujo la utilidad contable y la ley impide deducirlo, se vuelve a sumar para calcular la renta imponible.',
 'Deducción':'Una deducción es una rebaja autorizada al calcular la base. Puede eliminar, por ejemplo, un ingreso contable que la ley excluye de tributación.',
 'Resultado contable antes de impuesto':formulaGuides[0][0],
 'RLI':formulaGuides[2][0],
 'Diferencia tributaria':'Surge cuando la contabilidad y la normativa tributaria reconocen una partida por montos distintos o en períodos diferentes.',
 'Conciliación tributaria':'Es el cálculo que conecta la utilidad contable con la renta que se grava. Se parte de la utilidad antes del impuesto, se suman los agregados y se restan las deducciones.',
 'Pago definitivo':'Es la entrega de dinero que cancela el saldo pendiente con el fisco una vez descontados los anticipos.',
 'Gasto por impuesto corriente':'Es el impuesto que corresponde a la renta del ejercicio. Lo anticipado durante el año reduce la deuda que queda por pagar.'
}
