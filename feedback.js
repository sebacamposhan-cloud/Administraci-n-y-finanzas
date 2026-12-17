import {formulas,examples,reverseCases} from './formulas.js'
import {chapter} from './course.js'
import {fmt,number,classes,account,canonical} from './ledger.js'
import {explainLine} from './simulation.js'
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
// Fundamento común al caso de aplicación y a su variante de examen.
// La clave es el concepto, no la posición de la respuesta en pantalla.
export const appliedReasons={
 'Renta generada':'La empresa ya obtuvo la utilidad. Reinvertirla cambia su destino, pero por sí solo no reduce la base del IDPC en el régimen general.',
 'Retiro efectivo':'La empresa ganó el dinero antes. El hecho que se pregunta ahora es la entrega de parte de esas ganancias al dueño.',
 'PPM':'Son anticipos que se acumulan durante el año. Al cierre se comparan con el impuesto determinado para saber cuánto falta o sobra.',
 'Saldo a favor':'Si se adelantaron $120 y se debían $100, los $20 de exceso quedan a favor de la empresa.',
 'Impuesto por pagar':'La empresa todavía debe al fisco la parte que los anticipos y créditos no alcanzaron a cubrir. Esa obligación es un pasivo.',
 'Devengo del impuesto':'Se reconoce la obligación al generarse y se cancela la deuda cuando se paga.',
 'Año comercial':'Fíjate en el período en que se ganó la renta. La declaración anual habitual se presenta al año siguiente, llamado año tributario.',
 'Tasa de anticipo':'La pista es que se aplica sobre los ingresos del mes para adelantar dinero. La tasa anual se aplica sobre la renta afecta.',
 'Tasa de IDPC':'Este porcentaje convierte la base anual afecta en impuesto. Los anticipos se descuentan después.',
 'Impuesto determinado':'Al multiplicar la base positiva por la tasa anual se obtiene el impuesto del ejercicio. Todavía falta restar los anticipos para conocer el saldo.',
 'Agregado':'El gasto ya hizo bajar la utilidad. Para impedir que también rebaje el impuesto, se suma una sola vez el importe rechazado al calcular la base.',
 'Deducción':'El ingreso ya hizo subir la utilidad. Si la ley lo excluye de la base, hay que restarlo una vez. Con utilidad de $100 que incluye $15 excluidos, la base queda en $85 sin otros ajustes.',
 'Resultado contable antes de impuesto':'El estado de resultados muestra la ganancia o pérdida antes de impuestos. Se parte de esa cifra con su signo y luego se hacen los ajustes tributarios.',
 'RLI':'Una vez sumados los agregados y restadas las deducciones ya se tiene la renta tributaria. Falta aplicar la tasa si la base es positiva.',
 'Diferencia tributaria':'Compara lo descontado en los libros con lo admitido por la ley. Si se descontaron $10 y solo se admiten $6, hay que sumar $4. Si se admiten $14, se restan $4.',
 'Conciliación tributaria':'Hay que explicar cada cambio desde la utilidad contable hasta la renta imponible. Para ello se identifican y cuantifican los agregados y las deducciones.',
 'Pago definitivo':'La deuda ya estaba registrada. Al transferir el saldo disminuyen Banco y el impuesto por pagar. El gasto se reconoció antes.',
 'Gasto por impuesto corriente':'El estado de resultados recoge el impuesto del período. Se carga el gasto al Debe y se abona la obligación al Haber.',
 'Activo':'La empresa controla el uso del recurso y espera obtener beneficios de él. También un derecho sin forma física puede ser un activo.',
 'Pasivo':'La empresa ya recibió algo y quedó obligada a entregar dinero, bienes o servicios. Esa obligación existe aunque aún no venza.',
 'Patrimonio':'Si se usan recursos para pagar todas las deudas, el remanente corresponde a los propietarios. Por eso se calcula activo menos pasivo.',
 'Ingreso':'El servicio ya se prestó. La empresa ganó el precio y puede reconocerlo aunque el cliente pague después.',
 'Gasto':'El recurso se consumió en la administración de este período y ya no queda un derecho a usarlo en el futuro.',
 'Dividendo':'La junta distribuye ganancias ya obtenidas. Disminuye el patrimonio y se crea una deuda con los accionistas hasta el pago.',
 'Débito':'Un cargo al Debe aumenta un activo como Caja o reduce una deuda. El efecto depende de la clase de cuenta.',
 'Crédito contable':'Un abono al Haber aumenta un pasivo o reduce un activo como Caja. La palabra crédito aquí indica el lado del asiento.',
 'Saldo deudor':'El Debe supera al Haber. Al restar los abonos de los cargos queda una diferencia a la izquierda.',
 'Saldo acreedor':'El Haber supera al Debe. Al restar los cargos de los abonos queda una diferencia a la derecha.',
 'Costo histórico':'El punto de partida es el precio de adquisición más lo necesario para dejar el equipo operativo. Una cotización posterior no modifica por sí sola ese costo.',
 'Inventario':'La empresa compró el bien para venderlo dentro de su giro. El destino del bien permite distinguirlo de un equipo para uso propio.',
 'Propiedades, planta y equipo':'El bien físico se mantendrá en uso durante varios períodos para operar la empresa.',
 'Costo directamente atribuible':'Sin ese desembolso inicial el equipo no estaría en condiciones de funcionar donde se necesita. Por eso forma parte del costo del activo.',
 'Cuenta temporal':'Al cierre, el saldo pasa al resultado del ejercicio. El período siguiente debe medir únicamente los ingresos y gastos de ese nuevo período.',
 'Devengo':'Identifica cuándo se hizo el trabajo. Ese período recibe el ingreso o el gasto aunque el dinero o la factura lleguen en otra fecha.',
 'Pago anticipado':'La empresa entregó dinero y conserva el derecho a recibir el servicio. Ese activo pasa a gasto a medida que se consume.',
 'Cobro anticipado':'La empresa recibió dinero y quedó obligada a cumplir. Primero registra un pasivo y reconoce el ingreso al prestar el servicio.',
 'Balance':'Se necesitan los saldos que existen en una fecha concreta. El balance reúne los recursos, las obligaciones y el patrimonio a esa fecha.',
 'Estado de resultados':'Se busca explicar qué se ganó y qué se consumió entre dos fechas. La diferencia determina la utilidad o la pérdida.',
 'Notas':'El estado principal resume importes. Las notas que lo acompañan detallan su composición y los criterios usados para medirlos.',
 'Activo corriente':'Se incluye lo que se espera vender o consumir dentro del ciclo normal, aunque dure más de un año. También se incluye lo cobrable en los próximos doce meses.',
 'Pasivo corriente':'Se debe pagar dentro del ciclo normal o en los próximos doce meses sin poder aplazarlo. Se separa de la deuda de largo plazo.',
 'Utilidades retenidas':'La parte de las ganancias que no se reparte permanece en el patrimonio. Puede estar invertida en bienes o derechos de cobro.',
 'Ecuación patrimonial':'Cada peso de activo se financia con deuda o con patrimonio. Si la deuda se convierte en capital, baja un componente y sube el otro por igual.',
 'Cierre':'Se traspasan los ingresos y gastos al resultado del período. Así las cuentas temporales empiezan el nuevo año en cero.',
 'Balance de ocho columnas':'Hay cuatro pares de columnas. Sumas, saldos, cuentas de balance y cuentas de resultado. Así se sigue cada cuenta hasta su destino.',
 'Depreciación del ejercicio':'Se pide solo el consumo del período. Por ejemplo, con una cuota anual de $120 y uso uniforme, un trimestre consume $30.',
 'Depreciación acumulada':'Para determinar el valor libro hay que descontar todo el desgaste reconocido hasta la fecha, incluidas las cuotas de años anteriores.',
 'Base de caja':'El registro espera a que entre el dinero. Bajo devengo, la entrega del bien o del servicio permitiría reconocer el ingreso antes del cobro.',
 'Ingreso a crédito':'La entrega ya se cumplió. Se registra un ingreso y un derecho a cobrar en Clientes. Cuando se cobre solo cambiará la composición del activo.',
 'Gasto pendiente de pago':'El servicio ya se consumió. Se reconoce un gasto y una deuda que quedará pendiente hasta el pago.',
 'Gasto pagado al contado':'El servicio se consumió y se pagó a la vez. Se reconoce el gasto y disminuye el dinero disponible.',
 'Ingreso al contado':'Se completó la prestación y se recibió el dinero al mismo tiempo. Aumentan el disponible y el ingreso.',
 'Entidad separada':'Los recursos y las obligaciones del negocio se distinguen de los personales del dueño. Sus consumos privados no son gastos de la empresa.',
 'Medición al costo':'El bien se reconoce inicialmente por el precio acordado más los desembolsos necesarios para dejarlo listo. Una rebaja frente al precio de lista no genera una ganancia al comprar.'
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
 if(q.archived)return {method:q.e}
 if(q.criterion)return {mistake:q.errors[x],method:q.e,rule:q.criterion}
 if(q.intro)return {method:q.e}
 if(Array.isArray(q.v)&&!q.fields)return {mistake:answerGap(q,x),method:q.v.map(row=>row[0]+' · '+explainLine(row)).join('\n'),rule:'Comprueba que las dos columnas sumen '+fmt(q.v.reduce((sum,row)=>sum+row[1],0))+'. El orden de las filas es libre.'}
 if(q.formula!=null)return formulaFeedback(q,x)
 let mistake=answerGap(q,x)
 const section=chapter(q)
 if(q.f==='Clasificación aplicada'){
 const meaning={'Activo':'un recurso controlado','Pasivo':'una obligación con terceros','Patrimonio':'la participación de los propietarios','Ingreso':'un importe ganado','Costo':'un consumo vinculado a lo vendido','Gasto':'un consumo del período','Correctora':'una rebaja del valor de un activo'}
 const key=v=>v?.split(' ')[0]
 if(meaning[key(x)]&&x!==q.v){
 mistake=key(x)===key(q.v)?'La clase es correcta. Revisa el plazo y el ciclo normal de la empresa.':'Elegiste '+x+', que representa '+meaning[key(x)]+'. Aquí se identifica '+meaning[key(q.v)]+'.'
 }
 return {mistake,method:q.e}
 }
 const topic=concepts[q.m]?.find(c=>c[1]===q.f)
 const chosen=concepts[q.m]?.find(c=>c[1]===x||c[2]===x)
 if(chosen&&chosen!==topic&&x!==q.v)mistake=taxDefinitions[chosen[1]]??(chosen[1]+' · '+chosen[2]+'.')
 if(q.f==='RLI'&&/PPM/.test(q.opts?.join(' '))){
 const why={'Un PPM imputable':'El anticipo que elegiste reduce lo que queda por pagar. La base ya se calculó antes de usarlo.','Una deducción tributaria procedente':'Esa rebaja modifica la renta afecta antes de calcular el impuesto. Aquí se pide descontar dinero ya pagado.','Un retiro de utilidades':'Un retiro distribuye ganancias a los socios. No constituye un gasto deducible ni un anticipo al fisco.','Una amortización de capital de un préstamo':'Devolver capital cancela una deuda con el banco. No reduce la renta ni adelanta impuestos.'}
 return {...taxBridge,mistake:x===q.v?'':why[x],method:q.e}
 }
 if(q.f==='Devengo del impuesto'&&q.t===0){
 return {mistake:x&&x!=='?'&&x!==q.v?'La fecha elegida no corresponde al hecho preguntado. Identifica si se pide reconocer el gasto o registrar la salida de dinero.':'',concept:'Devengar el impuesto significa reconocer el gasto en el ejercicio que generó la obligación, aunque el dinero salga después.',method:q.e,example:'Si en diciembre se generan $250.000 de impuesto sin anticipos, se reconoce ese gasto y una deuda de $250.000. En abril se cancela la deuda contra Banco. El gasto ya se registró en diciembre.',rule:'El gasto sigue a la obligación. Banco sigue al pago.'}
 }
 if(q.application&&appliedReasons[q.f]){
 return {mistake,method:appliedReasons[q.f]}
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
