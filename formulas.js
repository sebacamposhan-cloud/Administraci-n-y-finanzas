// Cada ficha vincula regla, despeje, condición de uso, distractores y un caso distinto del ejemplo.
export const formulas=[
 [0,'Resultado antes de impuestos','Ingresos − costos − gastos','Ingresos = resultado + costos + gastos','Incluye los ingresos y gastos del período antes del impuesto. Excluye aportes y préstamos.','Ingresos − costos + gastos','Ingresos + costos − gastos','Ingresos − gastos','Una empresa vende por 90, consume 50 en obra y gasta 12 en administración. No hay otras partidas.',[90,50,12],28,'90 − 50 − 12','Si aumenta el gasto en 1, el resultado baja en 1.'],
 [1,'Anticipo mensual','Base mensual × tasa de anticipo','Base mensual = anticipo ÷ tasa positiva','Usa la base que indique el caso y convierte el porcentaje a decimal.','Base mensual ÷ tasa de anticipo','Base mensual × tasa anual de IDPC','Base mensual × (1 − tasa de anticipo)','Se exige un PPM del 2% de las ventas del mes, que fueron 850. La tasa anual supuesta es 25%.',[850],17,'850 × 0,02','Se aplica la tasa del anticipo, aunque conozcas la anual.'],
 [2,'Renta líquida imponible','Resultado + agregados − deducciones','Agregados = RLI − resultado + deducciones','Parte del resultado contable antes del impuesto. Usa solo los ajustes procedentes.','Resultado − agregados + deducciones','Resultado + agregados + deducciones','Resultado − agregados − deducciones','La utilidad contable antes del impuesto es 32. Debes reincorporar 9 y rebajar 5.',[32,9,5],36,'32 + 9 − 5','El agregado revierte una rebaja contable.'],
 [2,'Deducciones','Resultado + agregados − RLI','RLI = resultado + agregados − deducciones','Úsala para reconstruir la rebaja faltante en una conciliación.','RLI − resultado − agregados','Resultado − agregados − RLI','RLI + agregados − resultado','La base tributaria es 26, la utilidad antes de impuesto 30 y los agregados 7.',[26,30,7],11,'30 + 7 − 26','Comprueba sustituyendo la rebaja en la conciliación.'],
 [3,'Ajuste neto por depreciación','Cuota contable − cuota fiscal','Cuota fiscal = cuota contable − ajuste neto','La cuota contable ya redujo la utilidad. Suma el ajuste con su signo al resultado.','Cuota fiscal − cuota contable','Cuota fiscal + cuota contable','− Cuota fiscal','Se contabilizaron 6 de depreciación y el ejercicio permite descontar 14 en total. Conserva el signo.',[6,14],-8,'6 − 14','Un ajuste negativo disminuye la base.'],
 [4,'IDPC antes de créditos','Máx(0, RLI) × tasa','RLI positiva = impuesto ÷ tasa positiva','Modelo ordinario simplificado. Máx elige el mayor valor entre los paréntesis.','Ventas × tasa','Máx(0, RLI) ÷ tasa','Máx(0, RLI) × (1 − tasa)','La base tributaria es 84, las ventas son 300 y la tasa anual supuesta es 25%.',[84,300],21,'84 × 0,25','Usa la renta afecta, no las ventas.'],
 [4,'Saldo por pagar','Máx(0, IDPC − PPM)','Si hay saldo positivo, IDPC = saldo + PPM','Solo hay pagos provisionales mensuales imputables. Si sobran anticipos, el pago es cero.','Máx(0, PPM − IDPC)','IDPC + PPM','IDPC sin descontar anticipos','El impuesto determinado es 45 y se anticiparon 19. No hay otros créditos.',[45,19],26,'45 − 19','Los anticipos se descuentan del impuesto.'],
 [4,'Saldo a favor','Máx(0, PPM − IDPC)','Si hay excedente, PPM = IDPC + excedente','Supón que solo se imputan anticipos y no hay otras obligaciones.','Máx(0, IDPC − PPM)','PPM + IDPC','PPM sin descontar impuesto','Los anticipos suman 27 y el impuesto anual determinado es 18.',[27,18],9,'27 − 18','Se busca el exceso de anticipos, no la deuda.'],
 [5,'Patrimonio','Activo − pasivo','Activo = pasivo + patrimonio','Considera todas las obligaciones, incluso las de largo plazo.','Pasivo − activo','Activo + pasivo','Activo − pasivo corriente solamente','La empresa controla recursos por 125 y debe 40 a corto y 30 a largo plazo.',[125,40,30],55,'125 − 40 − 30','Lo que queda para los propietarios puede ser negativo.'],
 [6,'Porción no corriente de una deuda','Deuda total − porción corriente','Deuda total = porción corriente + porción no corriente','La parte restante se puede diferir más de doce meses y queda fuera del ciclo normal.','Porción corriente − deuda total','Deuda total + porción corriente','Deuda total sin separar vencimientos','De un préstamo de 95 vencen 18 en tres meses. El resto se puede diferir cuatro años fuera del ciclo.',[95,18],77,'95 − 18','Solo la parte de largo plazo queda en este grupo.'],
 [7,'Deuda con proveedores al comprar','Precio − pago inicial','Pago inicial = precio − deuda inicial con proveedores','Compra parcialmente financiada por el proveedor, sin intereses ni otras partidas.','Pago inicial − precio','Precio + pago inicial','Precio completo','Se adquiere una grúa por 140 y se transfieren 56. El proveedor financia el saldo.',[140,56],84,'140 − 56','El activo se reconoce al costo completo.'],
 [8,'Saldo deudor','Débitos − créditos','Débitos = saldo deudor + créditos','Los cargos superan los abonos. Las sumas incluyen la apertura.','Créditos − débitos','Débitos + créditos','Débitos sin restar abonos','En el mayor de Banco los cargos suman 95 y los abonos 37, incluida la apertura.',[95,37],58,'95 − 37','El exceso queda en el Debe.'],
 [8,'Saldo acreedor','Créditos − débitos','Créditos = saldo acreedor + débitos','Los abonos superan los cargos. Incluye el saldo inicial en las sumas.','Débitos − créditos','Créditos + débitos','Créditos sin restar cargos','La cuenta Proveedores registra cargos por 14 y abonos por 58, incluida la apertura.',[14,58],44,'58 − 14','El exceso queda en el Haber.'],
 [8,'Abono faltante','Total Debe − otros abonos','Total Debe = otros abonos + abono faltante','En un asiento completo la suma del Debe es igual a la del Haber.','Otros abonos − total Debe','Total Debe + otros abonos','Total Debe sin considerar otros abonos','En un asiento compuesto hay cargos de 63 y 27. Ya registraste un abono de 41 y falta uno.',[63,27,41],49,'63 + 27 − 41','El cuadre es necesario. Comprueba además las cuentas.'],
 [9,'Anticipo de cliente pendiente','Anticipo recibido − importe aplicado','Anticipo recibido = saldo pendiente + importe aplicado','El importe aplicado corresponde al trabajo ya cumplido. No hay devoluciones.','Importe aplicado − anticipo recibido','Anticipo recibido + importe aplicado','Importe aplicado únicamente','El cliente adelantó 70 y ya se aplicaron 28 al trabajo entregado.',[70,28],42,'70 − 28','Lo pendiente representa un pasivo.'],
 [9,'Seguro anticipado pendiente','Prima pagada − gasto acumulado','Gasto acumulado = prima − saldo pendiente','La prima es el precio de la cobertura. Distribúyela uniformemente si así se indica.','Prima pagada + gasto acumulado','Gasto acumulado − prima pagada','Solo el gasto acumulado','Se pagaron 96 por doce meses uniformes de seguro. Han transcurrido tres meses completos.',[96],72,'96 − (96 ÷ 12 × 3)','La cobertura futura permanece como activo.'],
 [10,'Pasivo total','Activo − patrimonio','Patrimonio = activo − pasivo','Usa el patrimonio con su signo, incluyendo el resultado del período.','Patrimonio − activo','Activo + patrimonio','Activo − capital aportado solamente','El activo suma 148 y el patrimonio total 61, del cual 50 corresponden al aporte inicial.',[148,61,50],87,'148 − 61','Capital y patrimonio total pueden diferir.'],
 [11,'Utilidad bruta','Ventas netas − costo de ventas','Costo de ventas = ventas netas − utilidad bruta','Detente antes de administración y comercialización.','Ventas netas − gastos de administración','Ventas netas + costo de ventas','Ventas netas − costo de ventas − administración','Las ventas netas son 112, el costo vendido 65 y la administración 9.',[112,65,9],47,'112 − 65','Los gastos administrativos se restan en el siguiente subtotal.'],
 [11,'Resultado operacional','Utilidad bruta − gastos operacionales','Utilidad bruta = resultado operacional + gastos operacionales','Esquema simple con gastos de administración y venta. Los intereses financieros quedan fuera.','Utilidad bruta + gastos operacionales','Utilidad bruta − intereses','Utilidad bruta − gastos operacionales − intereses','La utilidad bruta es 62, los gastos administrativos 17, los de venta 8 y los intereses 3.',[62,17,8,3],37,'62 − 17 − 8','El interés se considera después del resultado operacional.'],
 [11,'Utilidad neta','Resultado antes de impuestos − gasto por impuesto','Resultado antes de impuestos = utilidad neta + gasto por impuesto','El gasto tributario ya está calculado. El saldo por pagar puede ser diferente.','Resultado antes de impuestos + gasto por impuesto','Resultado antes de impuestos − PPM','Resultado antes de impuestos − saldo por pagar','La utilidad antes del impuesto es 64, el gasto tributario 16 y los anticipos 5.',[64,16,5],48,'64 − 16','Los pagos anticipados no son el gasto.'],
 [12,'Depreciación lineal anual','(Costo − residual) ÷ años','Costo = cuota anual × años + residual','Año completo y vida útil en años. Resta el valor residual antes de dividir.','Costo − residual ÷ años','(Costo + residual) ÷ años','Costo ÷ años','Una máquina costó 126, se estima recuperar 14 al final y se usará ocho años completos.',[126,14],14,'(126 − 14) ÷ 8','La cuota mensual se obtiene dividiendo la anual por 12.'],
 [12,'Valor libro','Costo − depreciación acumulada','Costo = valor libro + depreciación acumulada','Modelo al costo sin deterioro ni revaluación. La acumulada incluye la cuota actual.','Costo − cuota del último año','Costo + depreciación acumulada','Costo − depreciación acumulada − cuota actual','El equipo costó 160. Ya acumula depreciación de 52, incluidos 13 de este año.',[160,52,13],108,'160 − 52','No dupliques la cuota del año.'],
 [13,'Patrimonio final','Inicial + aportes + resultado neto − dividendos','Inicial = final − aportes − resultado neto + dividendos','Sin otros movimientos patrimoniales. Registra la pérdida con signo negativo.','Inicial + aportes − resultado neto − dividendos','Inicial + aportes + resultado neto + dividendos','Inicial + resultado neto − dividendos','El patrimonio inicial es 85. Hay aportes por 22, pérdida de 9 y dividendos reconocidos de 4.',[85,22,9,4],94,'85 + 22 − 9 − 4','Los dividendos reducen el patrimonio, sin ser gasto.'],
 [14,'Inventario final','Inventario inicial + compras − costo vendido','Costo vendido = inicial + compras − final','Sin mermas ni devoluciones. Valora las salidas al costo.','Inventario inicial + compras − ventas','Inventario inicial − compras + costo vendido','Inventario inicial + compras + costo vendido','La bodega abre con 29, recibe compras por 42 y vende por 50 productos que costaron 31.',[29,42,50,31],40,'29 + 42 − 31','El precio de venta incluye el margen y no mide la salida del inventario.']
].map(([section,name,rule,inverse,condition,w1,w2,w3,scenario,amounts,result,work,tip],id)=>
 ({section,name,rule,inverse,condition,wrong:[w1,w2,w3],scenario,amounts,result,work,tip,id}))

// La reserva cambia la incógnita. El caso y las cifras quedan fuera de las fichas.
export const reverseCases=[
 ['Resultado 32, costos 40 y gastos 9. Reconstruye ingresos.',81,'32 + 40 + 9','Resultado − costos − gastos','Resultado + costos − gastos'],
 ['PPM 6 a una tasa de anticipo del 3%. Recupera la base mensual.',200,'6 ÷ 0,03','Anticipo × tasa','Anticipo − tasa'],
 ['RLI 48, resultado 41 y deducciones 8. Determina los agregados.',15,'48 − 41 + 8','RLI − resultado − deducciones','Resultado − RLI + deducciones'],
 ['Resultado 63, agregados 7 y rebajas 11. Reconstruye la base.',59,'63 + 7 − 11','Resultado − agregados + deducciones','Resultado + agregados + deducciones'],
 ['Cuota contable 13 y ajuste neto firmado de −5. Determina la cuota fiscal.',18,'13 − (−5)','Cuota contable + ajuste neto','Ajuste neto − cuota contable'],
 ['Impuesto antes de créditos 39 a tasa supuesta de 25%. Recupera la base positiva.',156,'39 ÷ 0,25','Impuesto × tasa','Impuesto ÷ (1 − tasa)'],
 ['Saldo por pagar 17 después de imputar PPM por 25. Reconstruye el impuesto determinado.',42,'17 + 25','Saldo − PPM','PPM − saldo'],
 ['El excedente es 9 y el IDPC determinado 15. Determina los PPM.',24,'9 + 15','IDPC − excedente','Excedente − IDPC'],
 ['Obligaciones por 65 y fondos propios por 78. Reconstruye los activos.',143,'65 + 78','Pasivo − patrimonio','Patrimonio − pasivo'],
 ['Un préstamo tiene cuotas corrientes por 14 y saldo a largo plazo de 69. Determina la deuda total.',83,'14 + 69','Porción corriente − porción no corriente','Porción no corriente − porción corriente'],
 ['El proveedor financia 55 de una máquina cuyo precio es 92. ¿Cuánto se pagó al comprar?',37,'92 − 55','Precio + deuda','Deuda − precio'],
 ['Saldo deudor de 25 y abonos acumulados de 39. Reconstruye los débitos.',64,'25 + 39','Saldo deudor − créditos','Créditos − saldo deudor'],
 ['Saldo acreedor 16 y cargos acumulados 47. Reconstruye los créditos.',63,'16 + 47','Débitos − saldo acreedor','Saldo acreedor − débitos'],
 ['Los abonos conocidos sumaban 35 y el último fue 19. Determina el total del Debe del asiento cuadrado.',54,'35 + 19','Otros abonos − último abono','Último abono − otros abonos'],
 ['Del adelanto se aplicaron 24 y quedaron pendientes 18. ¿Cuál fue el anticipo recibido?',42,'24 + 18','Saldo pendiente − importe aplicado','Importe aplicado − saldo pendiente'],
 ['Se desembolsaron 78 por cobertura de seguro y quedan 26 de activo. ¿Cuánto se ha consumido?',52,'78 − 26','Prima + saldo pendiente','Saldo pendiente − prima'],
 ['Activos 156 y obligaciones 59. Calcula la participación residual.',97,'156 − 59','Activo + pasivo','Pasivo − activo'],
 ['Las ventas netas alcanzan 105 y el beneficio bruto 42. Encuentra el costo vendido.',63,'105 − 42','Ventas netas + utilidad bruta','Utilidad bruta − ventas netas'],
 ['Resultado operacional 23 después de gastos operacionales de 29. Determina el beneficio bruto.',52,'23 + 29','Resultado operacional − gastos operacionales','Gastos operacionales − resultado operacional'],
 ['Resultado neto 53 y gasto tributario 18. Calcula la utilidad antes del impuesto.',71,'53 + 18','Utilidad neta − impuesto','Impuesto − utilidad neta'],
 ['La cuota lineal anual es 11 por seis años y el residual 7. Calcula el costo activado.',73,'11 × 6 + 7','Cuota anual × años − residual','Cuota anual ÷ años + residual'],
 ['Valor neto en libros 79 y depreciación acumulada 36. Obtén el costo inicial sin deterioro.',115,'79 + 36','Valor libro − depreciación acumulada','Depreciación acumulada − valor libro'],
 ['Patrimonio final 130, aportes 24, utilidad neta 21 y dividendos 5. Obtén el patrimonio de apertura.',90,'130 − 24 − 21 + 5','Final + aportes + resultado − dividendos','Final − aportes − resultado − dividendos'],
 ['Stock inicial 45, compras 60 y stock final 28. Determina el costo vendido sin mermas.',77,'45 + 60 − 28','Inicial − compras + final','Final + compras − inicial']
]
const formulaPrompts=`Una constructora solo reconoce ingresos, costos y gastos antes del IDPC. ¿Cómo obtiene el resultado contable previo al impuesto?|Conoces el resultado antes del IDPC, los costos y los gastos. ¿Cómo reconstruyes los ingresos del período?
¿Qué operación permite calcular el PPM si conoces la base mensual y la tasa de anticipo en decimal?|Una empresa pagó un PPM calculado con una tasa positiva conocida. ¿Cómo recuperas la base mensual?
Al conciliar la utilidad antes del IDPC, ¿cómo incorporas agregados y deducciones para obtener la renta líquida imponible (RLI)?|Conoces la RLI, el resultado antes del IDPC y las deducciones. ¿Cómo hallas los agregados?
¿Qué expresión permite revisar cuánto se dedujo si conoces el resultado contable, los agregados y la RLI?|La conciliación para el IDPC muestra resultado contable, agregados y deducciones. ¿Cómo reconstruyes la RLI?
La depreciación contable ya redujo la utilidad. ¿Qué ajuste neto sumas al resultado para reemplazarla por la cuota fiscal al calcular el IDPC?|Se sumó la cuota contable y se restó la fiscal al conciliar la base de IDPC. ¿Cómo recuperas la cuota fiscal con el ajuste neto y la cuota contable?
Si una RLI negativa no genera impuesto corriente, ¿qué fórmula da el IDPC antes de créditos para cualquier signo de la RLI?|Se calculó IDPC sobre una renta positiva con una tasa conocida mayor que cero. ¿Cómo recuperas la base a partir del impuesto antes de créditos?
Solo se imputan PPM al IDPC. ¿Cómo calculas cuánto queda por pagar, incluso si los anticipos superan el impuesto?|Después de descontar únicamente los PPM todavía hay saldo por pagar. ¿Cómo obtienes el IDPC original?
¿Qué fórmula mide el saldo a favor si se imputan solo PPM al IDPC y el excedente nunca puede ser negativo?|Los PPM superaron el IDPC. Si conoces el excedente y el impuesto determinado, ¿cómo recuperas el total anticipado?
¿Qué operación muestra cuánto queda para los dueños tras descontar las obligaciones del total de recursos?|¿Cómo se reconstruye el activo total a partir de la deuda y la participación de los dueños?
El banco informa el total de una deuda y la parte corriente. ¿Cómo calculas la porción no corriente?|Una deuda se presenta en dos partidas, corriente y no corriente. ¿Cómo obtienes el total adeudado?
Se paga parte de una compra al contado y el proveedor financia el resto sin intereses. ¿Qué deuda nace?|Conoces el precio de compra y la deuda inicial con el proveedor. Sin otros pagos ni descuentos, ¿cuánto se pagó al contado?
Si los débitos acumulados superan los créditos, ¿cómo calculas el saldo deudor en valor positivo?|Una cuenta tiene saldo deudor y conoces el total de créditos. ¿Cómo reconstruyes los débitos acumulados?
Los créditos superan a los débitos. ¿Qué operación da el saldo acreedor en valor positivo?|Conoces el saldo acreedor y los débitos acumulados. ¿Qué expresión recupera el total de créditos?
Todos los cargos están registrados y falta un solo abono para cuadrar el asiento. ¿Cómo lo calculas?|Si conoces el abono que faltaba y los demás abonos, ¿cuánto debe sumar el Debe para que el asiento cuadre?
Un cliente adelantó dinero y parte ya se aplicó a servicios prestados. ¿Qué importe sigue como pasivo?|Sin devoluciones, ¿cómo reconstruyes el anticipo original a partir de lo aplicado y lo aún pendiente?
Se pagó una prima de seguro por adelantado. ¿Qué parte permanece en el activo tras reconocer el gasto acumulado?|Si conoces la prima pagada y el activo que queda por consumir, ¿qué gasto de seguro se ha acumulado?
Al revisar un balance conoces los activos y el patrimonio. ¿Cómo obtienes las obligaciones totales?|El balance informa el activo y el pasivo. ¿Qué expresión permite verificar el patrimonio?
¿Qué cálculo muestra el margen bruto de las ventas antes de los gastos administrativos?|Si conoces ventas netas y utilidad bruta, ¿cómo determinas el costo de ventas?
Solo hay gastos operacionales después del margen bruto y antes del resultado operacional. ¿Cómo calculas ese resultado?|Sin otros rubros operativos, ¿cómo recuperas la utilidad bruta desde el resultado operacional?
El único cargo posterior al resultado antes de impuestos es el gasto por impuesto. ¿Cómo obtienes la utilidad neta?|Si solo se descontó el gasto por impuesto, ¿cómo reconstruyes el resultado antes de impuestos desde la utilidad neta?
Una máquina tiene valor residual y vida útil en años. ¿Cómo distribuyes su importe depreciable en cuotas anuales iguales?|Conoces la cuota lineal anual, la vida útil y el valor residual. ¿Cómo recuperas el costo original?
Un equipo se mide al costo sin deterioro ni revaluaciones. ¿Qué expresión da su valor libro?|Si el único ajuste al costo fue la depreciación acumulada, ¿cómo recuperas el costo desde el valor libro?
Solo hubo aportes, resultado neto y dividendos declarados. ¿Cómo actualizas el patrimonio inicial al cierre?|¿Cómo reconstruyes el patrimonio inicial si conoces el saldo final, los aportes, el resultado neto y los dividendos del año?
Solo hubo compras y salidas por ventas. ¿Qué costo queda en inventario al cierre?|Sin mermas ni devoluciones, ¿cómo obtienes el costo vendido con ambos inventarios y las compras?`.split('\n').map(line=>line.split('|'))
export function formulaItems(){
 return formulas.flatMap(x=>{
 const {id,section,name,rule,inverse,condition,wrong,scenario,result,work,tip}=x
 const [other,value,steps,w1,w2]=reverseCases[id]
 const base={m:Math.floor(section/5),section,formula:id,origin:'Original',f:'Fórmula · '+name,source:'Ejercicio propio · '+name+' · lectura '+(section%5+1)}
 const eq=name+' = '+rule
 const choices=[rule,...wrong]
 const answer=inverse.split(' = ')[1]
 const [direct,reverse]=formulaPrompts[id]
 const prompt='Usa pesos enteros. '+scenario+' Calcula «'+name+'».'
 const explain=eq+'. '+condition+' '+tip
 return [
 {p:direct,opts:choices,v:rule,e:explain},
 {p:scenario+' ¿Qué operación corresponde para obtener «'+name+'»?',opts:choices,v:rule,e:explain+' '+work+' = '+result+'.'},
 {p:prompt,v:result,e:explain+' '+work+' = '+result+'.'},
 {p:reverse,opts:[answer,w1,w2],v:answer,e:inverse+'. '+condition},
 {p:other+' Elige el despeje antes de calcular.',opts:[answer,w1,w2],v:answer,e:inverse+'. '+steps+' = '+value+'.'},
 {p:'Responde en pesos enteros. '+other,v:value,e:inverse+'. '+steps+' = '+value+'.'}
 ].map((item,j)=>({...base,...item,id:'F'+id+'-'+j,t:j%3,d:j<3?j:Math.min(2,j-2),reserved:j>=3}))
 })
}

export const examples=[
 '120 − 65 − 15 = 40 de utilidad antes de impuestos.',
 'Base de 2.000 al 1,5% → 2.000 × 0,015 = 30.',
 'Utilidad 50, agregado 8 y deducción 3 → 50 + 8 − 3 = 55.',
 'Resultado 80, agregados 6 y base 70 → 80 + 6 − 70 = 16.',
 'Cuota contable 9 y fiscal 12 → 9 − 12 = −3. Rebaja 3.',
 'Base positiva de 200 al 27% supuesto → 200 × 0,27 = 54. Con base −20 corresponde cero.',
 'Impuesto 70 y anticipos 40 → queda por pagar 30.',
 'Anticipos 40 e impuesto 33 → quedan 7 a favor.',
 'Activos 100 y pasivos 25 → patrimonio 75.',
 'Deuda 70 con 12 corrientes → 58 no corrientes.',
 'Precio 80 y pago inicial 20 → deuda 60.',
 'Debe 60 y Haber 25 → saldo deudor 35.',
 'Haber 70 y Debe 22 → saldo acreedor 48.',
 'Cargos 60 y 20, abono conocido 50 → faltan 30 al Haber.',
 'Recibes 90 y aplicas 30 → quedan 60 como pasivo.',
 'Seguro de 120 por 12 meses. Tras dos meses quedan 120 − 20 = 100.',
 'Activos 140 y patrimonio 80 → deudas 60.',
 'Ventas 200 y costo 120 → utilidad bruta 80.',
 'Utilidad bruta 80, administración 20 y venta 5 → operacional 55.',
 'Resultado antes de impuestos 50 y gasto por impuesto 12 → utilidad neta 38.',
 'Costo 84, residual 12 y vida útil 6 años → (84 − 12) ÷ 6 = 12 por año o 1 al mes.',
 'Costo 84 y depreciación acumulada 24 → valor libro 60.',
 'Inicial 90, aportes 15, utilidad 12 y dividendos 7 → final 110.',
 'Stock inicial 20, compras 30 y costo vendido 35 → stock final 15.'
]
