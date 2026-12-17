// El índice coincide con las 15 lecturas. Ninguna solución de examen se copia al curso.
export const course=[
['Qué hecho genera la obligación','Renta generada|Retiro efectivo|Devengo del impuesto|Fundamentos',
`Primero identifica a la empresa y por qué entró el dinero. Una obra cumplida genera ingreso. Un préstamo deja una obligación de devolver el principal. El aporte de un socio aumenta capital. Solo la primera operación aumenta la utilidad por ventas.

La categoría identifica el origen de la renta. Para determinar si la empresa debe pagar IDPC, revisa su régimen y las posibles exenciones. Distingue los dos modelos comparados en el capítulo IX del libro de 2013. En el modelo devengado importa la renta generada aunque los socios reinviertan todo. En el modelo histórico de retiro efectivo importa la distribución a los propietarios. Úsalo solo si el caso lo indica.

Ejemplo · Se gana una renta afecta de 80 y se reparten 15. Con devengo, la referencia es 80. En la comparación histórica basada exclusivamente en retiros sería 15. Si el impuesto del año se paga en abril siguiente, el gasto y la deuda se reconocen al cierre del año que los originó.`],
['Año comercial, régimen y porcentajes','Año comercial|Tasas y regímenes|Tasa de IDPC|Tasa de anticipo|Anticipo mensual',
`En el ciclo anual habitual, el año comercial es aquel en que se genera la renta. El año tributario es el siguiente, cuando se declara. Por ejemplo, renta de 2024 y declaración en 2025. Para elegir una tasa necesitas ambas referencias temporales y el régimen. El tamaño pequeño de una firma por sí solo no la exime.

El régimen general reconoce como regla los ingresos percibidos o devengados según corresponda. En Pro Pyme General revisa cobros y pagos y sus excepciones. Distingue ese régimen del Transparente, que libera a la empresa del IDPC.

Convierte el porcentaje dividiendo por 100. Si un ejercicio pide anticipar el 2% de ventas mensuales de $800.000, el PPM es 800.000 × 0,02 = $16.000. Si da una renta anual afecta de $300.000 al 12,5%, el impuesto anual es 300.000 × 0,125 = $37.500 antes de créditos. Son dos bases y dos tasas distintas.`],
['Reconstruir la base en ambos sentidos','Resultado contable antes de impuesto|RLI|Conciliación tributaria|Conciliación|Cálculo de RLI|Pérdida|Base negativa|Conciliación de pauta|Gastos aceptados|Ajustes',
`En una pauta identifica la última línea que todavía no incluye impuesto. Si partes de ventas, resta su costo para obtener margen bruto. Suma rendimientos afectos y resta administración, intereses, otros gastos y amortización contable una sola vez. Si ya recibiste el resultado, comienza allí.

Ejemplo en millones · Ventas 90 − costo 40 = margen 50. Añade rendimientos 4 y resta administración 16 y un gasto adicional 3. Antes de amortizar quedan 35. Al amortizar 5 quedan 30. Si esos 3 requieren agregado y la amortización fiscal permitida es 7, ya descontaste 5 y solo faltan 2. RLI = 30 + 3 − 2 = 31. Con tasa supuesta del 25%, IDPC = 7,75 y utilidad neta = 30 − 7,75 = 22,25. Si se dan PPM, réstalos del impuesto calculado para hallar el saldo por pagar, con mínimo cero. Si una pauta omite el agregado, calcula su versión y luego la corregida. La diferencia de impuesto aquí es 3 × 0,25 = 0,75.

Para despejar, agregado = RLI − resultado + deducciones. Deducciones = resultado + agregados − RLI. Conserva los signos. Una pérdida de 6 con agregado 4 da −2 de base y cero de impuesto ordinario. Con agregado 10 da base 4. En respuestas en pesos multiplica los millones por 1.000.000, incluso si hay decimales.`],
['Ajustar solo la diferencia','Agregado|Deducción|Diferencia tributaria|Gastos y ajustes|Depreciación fiscal|Depreciación acelerada|Exceso contable|Diferencia fiscal',
`Pregunta qué efecto ya tuvo la partida en libros. Si un gasto de 12 redujo la utilidad y se permiten 8, agrega 4. Si se permiten 15, deduce 3. Si un ingreso de 6 aumentó la utilidad pero se excluye expresamente, deduce 6. Un gasto aceptado ya contabilizado no se descuenta otra vez. El tratamiento de un gasto rechazado depende de la partida y la norma. Aplica el supuesto indicado.

Para depreciación lineal fiscal sin residual divide el costo por la vida tributaria dada. Por meses completos, multiplica la cuota anual por meses/12. Un equipo de $24.000.000 en 8 años permite $3.000.000 por año y $750.000 por tres meses. Si el caso autoriza 2 años, la cuota acelerada anual sería $12.000.000 y el exceso anual sobre la normal $9.000.000. Para conciliar, suma la cuota contable ya descontada y resta la fiscal autorizada. La vida contable sigue siendo una estimación separada.`],
['Del impuesto anual al pago','PPM|Saldo a favor|Impuesto por pagar|Impuesto determinado|Pago definitivo|Gasto por impuesto corriente|Pagos a cuenta|Caso integrado|Cálculo de impuesto|Resultado neto|Base inversa|Impuesto y saldo',
`Primero determina el resultado financiero. En una obra cobrada por 70 con materiales comprados por 35, consumidos por 25 y administración de 15, quedan 10 en inventario. La utilidad antes de impuesto es 70 − 25 − 15 = 30. Un préstamo o un aporte bancario no cambia esa utilidad. Con un agregado de 6 la base es 36.

Sin diferidos, el impuesto corriente al 25% es 9. Para recuperar una base positiva divide 9 por 0,25. El gasto es 9 y el resultado neto es 30 − 9 = 21. Los pagos provisionales mensuales (PPM) son anticipos imputables, no gastos adicionales. Con PPM de 5, el saldo por pagar es 4. Con PPM de 11, se paga cero y el saldo a favor es 2. Al pagar definitivamente se extingue la obligación sin repetir el gasto.`],
['Reconocer el elemento económico','Activo|Pasivo|Patrimonio|Ingreso|Gasto|Dividendo|Conceptos|Venta|Aporte|Pérdida anormal|Financiación|Capital|Arriendo|Costo del servicio|Comercialización',
`Mira desde la empresa. Pregunta si controla un recurso, debe algo o está registrando un cambio de sus fondos propios. Un derecho exclusivo a usar software puede ser un activo intangible. Maquinaria productiva y stock son activos aunque tengan destinos distintos. Un cobro previo al cumplimiento crea una obligación con el cliente.

Distingue aportes y distribuciones del desempeño. Si un socio aporta materiales por 12, suben activo y capital en 12. Si se acuerda repartir 3 de beneficios como dividendos exigibles, bajan los fondos propios en 3 y nace un pasivo de 3.

En los ejercicios por función, selecciona Costo para el recurso directamente asociado a una venta reconocida. Selecciona Gasto para administración, comercialización, intereses del período o pérdidas anormales. Si las opciones agrupan el costo de ventas dentro de gastos, usa esa categoría amplia.`],
['Plazos y destino del bien','Inventario|Propiedades, planta y equipo|Costo histórico|Costo directamente atribuible|Clasificación aplicada|Equipo propio',
`CP significa corto plazo y LP, largo plazo. Primero identifica el ciclo. Una vivienda aún en construcción destinada a venta y sus materiales incorporados siguen en inventario corriente aunque el ciclo normal dure 18 meses. Un terreno para reventa y otro para instalar oficinas pueden tener tratamientos diferentes. El segundo es un activo no corriente de uso propio. Separa la cuota exigible pronto del saldo que puede diferirse más de doce meses fuera del ciclo.

En propiedades, planta y equipo, el costo histórico inicial incluye el precio y lo indispensable para dejar el bien en condiciones de uso. Máquina por 50, traslado inicial 2 y montaje obligatorio 3 dan 55. Un precio de lista de 65 no produce una ganancia. El pago al contado o a plazo simple cambia la contrapartida, no el destino del bien.`],
['Traducir la operación al catálogo','Movimientos y clasificación|Depreciación|Pago de deuda|Compra mixta|Gasto mixto|Cobro|Compra a crédito',
`En el balance presenta activos, sus correctoras, pasivos y patrimonio. Al estado de resultados lleva ingresos, costos de ventas y gastos. El arriendo ganado es ingreso, mientras que el arriendo consumido de oficina es gasto.

En el diario identifica dos hechos. ¿Qué entra o se consume? ¿Cómo se financia? Usa el nombre específico entre comillas cuando se indique. Si el enunciado dice transferencia usa Banco, efectivo significa Caja y fondo menor significa Caja chica. Una venta simple a crédito genera Clientes. Para un pagaré usa Documentos por cobrar CP o Documentos por pagar LP según el sentido y plazo.

Una compra a crédito comercial aumenta Proveedores. Para un gasto pendiente con acreedores usa Acreedores CP. Si compras un vehículo por 50 y transfieres 40%, carga Vehículos 50 y abona Banco 20 y Proveedores 30. Si es un gasto de vigilancia bajo igual modalidad, carga Vigilancia de oficina 50 y abona Banco 20 y Acreedores CP 30. Identifica la clase de cada cuenta en el diccionario de abajo.

Cuando pagas una deuda ya reconocida, carga la deuda y abona el medio de pago. Al cobrar a Clientes, carga Banco y abona Clientes. Si devuelves un anticipo al cancelar un contrato, carga Anticipos de clientes CP y abona Caja o Banco. No registres venta ni gasto por esa devolución.`],
['Construir el asiento y calcular el saldo','Débito|Crédito contable|Saldo deudor|Saldo acreedor|Naturaleza del saldo|Caso integrado|Impuesto|Anticipo|Financiamiento',
`Débito o cargo es la anotación izquierda. Crédito o abono es la derecha. Si los cargos suman 74 y los abonos 30, el saldo es deudor por 44. Si se invierten los importes es acreedor por 44. Si son iguales queda saldada. Una cuenta acreedora puede ser ingreso, capital o una correctora.

Para los asientos del catálogo, si el enunciado menciona una cuenta entre comillas, usa ese nombre. Una venta al contado en efectivo aumenta Caja y una transferencia aumenta Banco. Un equipo recibido de los socios se carga como activo y se abona Capital. Si se paga una parte, divide el total entre Banco y la deuda pendiente. Por ejemplo, para un equipo de 50 con 40% transferido carga el activo por 50, abona Banco por 20 y Proveedores por 30. Para un gasto con saldo pendiente en Acreedores CP aplica el mismo reparto, cargando el gasto. Al pagar una obligación ya reconocida carga el pasivo y abona Banco o Caja.

En cada fila registra cuenta, clase y un solo importe. Los costos de venta crecen por el Debe. Las pérdidas acumuladas disminuyen el patrimonio y normalmente tienen saldo deudor. La depreciación acumulada es correctora de activo y crece por el Haber. En cada asiento verifica primero la causa del registro y al final la igualdad de columnas.`],
['Distinguir compra, consumo y devengo','Cuenta temporal|Devengo|Pago anticipado|Cobro anticipado|Obra en curso|Costo de venta|Anticipo a proveedor|Anticipo de cliente',
`La compra de materiales para almacenar aumenta Materiales. Si se incorporan a una obra propia para vender más adelante, siguen como activo en Obras en curso para venta. Cuando se reconoce la venta, pasa el valor consumido al Costo de ventas. Si se usaron directamente materiales por 7 de los 11 disponibles en una obra ya vendida, carga Costo de ventas 7 y abona Materiales 7. Quedan 4 de activo.

Si cobras por anticipado 12, aumenta Banco y nace un pasivo de 12. Al completar el trabajo, carga el anticipo y abona el ingreso por 12. Si pagas un seguro por adelantado, primero nace un activo. Lleva a gasto la parte consumida. Ingresos, costos y gastos son temporales, se saldan al cierre. Los derechos y deudas pendientes continúan en el balance.`],
['Clasificar y comprobar el balance','Balance|Notas|Activo corriente|Pasivo corriente|Ecuación patrimonial|Entidad separada|Pasivos|Activos|Ecuación contable|Balance clasificado|Compra mixta',
`La entidad se separa del dueño. Excluye sus deudas personales. Las notas explican políticas y desglosan cifras agrupadas. Un activo menor que las obligaciones puede dar patrimonio negativo. Si activo es 20 y deuda 23, el patrimonio es −3.

Agrupa banco disponible, clientes de corto plazo y existencias del ciclo en corriente. Incluye materiales aunque el ciclo normal dure más de doce meses. Para no corriente suma equipos de uso prolongado netos de depreciación acumulada. Incluye en pasivo corriente proveedores, cuotas próximas e impuesto exigible pronto. La deuda fuera del ciclo que se puede diferir más de doce meses va a no corriente. Un balance que cuadra puede omitir una operación completa o contener una clasificación equivocada. Si no cuadra, revisa signos, omisiones y sumas. Si adquieres un equipo por 70 y transfieres 15, aumenta la deuda en 55.

En una lista mezclada, ventas y gastos entran al balance a través del resultado neto. Si ya figura incluido en patrimonio, no lo sumes de nuevo. Comprueba activo corriente + no corriente = pasivo corriente + no corriente + patrimonio.`],
['Separar desempeño y dinero','Estado de resultados|Base de caja|Ingreso a crédito|Gasto pendiente de pago|Gasto pagado al contado|Ingreso al contado|Utilidad bruta|Resultado operacional|Resultado antes de impuestos|Resultado neto|Intereses',
`La base de caja sigue cobros y pagos. El devengo sigue el cumplimiento y el consumo. Un aporte de socios y el principal de un préstamo quedan fuera de ventas. Una venta entregada en marzo que se cobra en mayo es ingreso a crédito en marzo. Luz de marzo pagada en abril es gasto pendiente de pago en marzo. Si prestación y pago coinciden, es al contado. Una utilidad positiva no garantiza dinero en banco.

Ejemplo · Ventas 120 − costo vendido 70 = bruta 50. Resta administración 12 y venta 8 para obtener operacional 30. Suma otros ingresos 4 y resta intereses de un préstamo de 300 al 2% mensual por un mes, es decir 6. Antes de impuestos quedan 28. Si la base es igual y la tasa supuesta es 25%, resta 7 y quedan 21 netos. Si la base es negativa, el impuesto ordinario del modelo es cero y la pérdida conserva su signo. Detente en el subtotal que piden.`],
['Costo, cuota y valor libro','Medición al costo|Costo inicial|Depreciación del ejercicio|Depreciación acumulada|Depreciación|Valor libro',
`En el modelo al costo suma precio, traslado inicial y montaje necesarios. Una tasación superior no origina una ganancia al comprar. Si precio 92 + flete 5 + instalación 3 = 100, residual 10 y vida 5 años, la cuota lineal anual es (100 − 10) ÷ 5 = 18. Por cuatro meses de uso son 18 × 4 ÷ 12 = 6.

Si al comenzar el período había 36 acumulados, al terminar hay 42 y el valor libro es 100 − 42 = 58. En el estado de resultados solo corresponde la cuota del período llevada a gasto. En el balance resta el acumulado una sola vez. El valor residual ya se consideró al calcular la cuota.`],
['Ocho columnas, cierre y patrimonio','Utilidades retenidas|Cierre|Balance de ocho columnas|Ocho columnas|Patrimonio final',
`Copia las sumas de débitos y créditos del mayor. Resta la menor a la mayor y coloca la diferencia en una sola columna de saldo. Distribuye ese saldo según la naturaleza de la cuenta. En este formato Pasivo incluye patrimonio. En el laboratorio escribe 0 en casillas sin importe.

En la hoja siguiente, Ganancias 60 menos Pérdidas 20 deja utilidad 40. El activo 140 supera en esos mismos 40 al capital previo de 100. Para cuadrar la hoja, registra la utilidad en Pasivo y Pérdidas. Esta fila de cuadre no es un gasto nuevo. Con pérdida se usa Activo y Ganancias.

Para cerrar en el diario, carga Ventas 60 y abona Resultado 60. Carga Resultado 20 y abona Arriendo 20. El saldo acreedor de 40 se incorpora al patrimonio. Si se distribuyen 12, quedan 28 retenidos y patrimonio final 128. Retener beneficios no implica mantenerlos en efectivo.`],
['Reconstruir saldos desde las operaciones','Inventario|Reconstruir balance|Mayor|Cuentas por cobrar|Caso integrado',
`Reconstruye Banco con saldo inicial + entradas efectivas − salidas efectivas. Clientes final = saldo inicial + ventas a crédito − cobros − devoluciones de esas ventas. Existencias finales = iniciales + compras − costo vendido. Para evitar saldo final negativo necesitas como mínimo el mayor entre cero y costo vendido menos compras. Revisa también si había unidades disponibles en cada fecha.

Ejemplo en miles · Aportes de banco 80 y stock 15 dan capital 95. Compra mobiliario por banco 10. Vende al contado 12 depositados y a crédito 24, con costos 8 y 14. Cobra 9 y repone stock por banco 11. Banco = 80 − 10 + 12 + 9 − 11 = 80. Clientes = 24 − 9 = 15. Stock = 15 + 11 − 22 = 4. Activo corriente = 99. Con mobiliario el total es 109. Ventas 36 − costos 22 = utilidad 14, de modo que capital 95 + resultado 14 = 109. Si piden pesos, el activo total es $109.000.

En casos con ajuste fiscal, agrega a la utilidad antes de impuesto el gasto que se indique reincorporar. Multiplica la base positiva por la tasa. Si el impuesto queda pendiente, aumenta el pasivo y disminuye la utilidad neta sin cambiar Banco.`]
]

const indexed=course.map(([,names])=>names.split('|'))
// Las etiquetas antiguas agrupan operaciones distintas. Se usa su identificador estable.
export function chapter(q){
 if(q.formula!=null||q.unit!=null)return q.section
 const n=Number(q.source?.match(/Banco previo · \w+-(\d+)/)?.[1])
 if(n){
  if(q.m===0){
   if([6,13,14,15,29].includes(n))return 1
   if(n===7||n===10||n>=36)return 4
   if(n===5||n>=30)return 2
  }
  if(q.m===1){
   if([6,7].includes(n)||n>=11&&n<=23)return 6
   if(n===10||n===9||n===33||n===44)return 9
   if(n===8||n>=24&&n<=35)return 7
   if(n===50)return 8
  }
  if(q.m===2&&n<=20)return [10,11,10,11,11,11,11,13,13,11,10,11,10,11,12,12,10,10,11,10][n-1]
 }
 if(q.m===1&&/^(Clasificación ·|Presentación ·)/.test(q.f))return 7
 if(q.m===1&&/^(Saldo normal ·|Diario ·|Incorporación ·|Gasto ·|Ingreso ·)/.test(q.f))return 8
 return indexed.findIndex((names,i)=>Math.floor(i/5)===q.m&&names.includes(q.f))
}
export const journal=[
 ['Aporte bancario','Banco','Capital'],
 ['Préstamo a seis meses','Banco','Préstamos CP'],
 ['Retiro para fondo menor','Caja chica','Banco'],
 ['Anticipo recibido por banco','Banco','Anticipos de clientes CP'],
 ['Compra de stock a crédito','Materiales','Proveedores'],
 ['Equipo aportado por socios','Maquinaria','Capital'],
 ['Equipo con pagaré a tres años','Maquinaria','Documentos por pagar LP'],
 ['Venta simple a crédito','Clientes','Ventas'],
 ['Servicio al contado en efectivo','Caja','Servicios prestados'],
 ['Sueldo de administración pagado','Sueldos administrativos','Banco'],
 ['Arriendo del mes transferido','Arriendo de oficina','Banco'],
 ['Interés del mes transferido','Intereses gasto','Banco'],
 ['Consumo en obra vendida','Costo de ventas','Materiales'],
 ['Cuota de mobiliario de oficina','Depreciación de oficina','Depreciación acumulada de mobiliario'],
 ['IDPC corriente pendiente','Gasto por IDPC','IDPC por pagar']
]
export const sheet=[
 ['Banco',160,20,140,0,140,0,0,0],
 ['Capital',0,100,0,100,0,100,0,0],
 ['Ventas',0,60,0,60,0,0,0,60],
 ['Arriendo',20,0,20,0,0,0,20,0],
 ['Utilidad',0,0,0,0,0,40,40,0],
 ['Total',180,180,160,160,140,140,60,60]
]

// Comprobaciones de transferencia con datos distintos de los test.
export const checks=[
 ['Una firma recibe 90 por un crédito y gana 25 por trabajos. Reinvierte los 25. ¿Cuánto representa renta en el modelo devengado sin gastos?', '25. El crédito se devuelve y reinvertir no borra la renta.'],
 ['En 2024 se generan ventas de 500 y renta de 100. Usa 1% provisional sobre ventas y 20% anual sobre renta. ¿Qué montos comparas y en qué año declaras?', 'Compara 5 de anticipos con 20 de impuesto. La declaración anual habitual corresponde a 2025.'],
 ['Con resultado −8, base 5 y deducciones 2, ¿cuánto se agregó?', '5 − (−8) + 2 = 15. Sustituye para verificar que −8 + 15 − 2 = 5.'],
 ['La depreciación contable ya restada es 7 y la fiscal admisible es 4. ¿Qué ajuste haces?', 'Agrega 3. También puedes revertir 7 y deducir 4.'],
 ['Una empresa ganó 40 antes del impuesto. La base es 50, la tasa dada es 20% y los PPM suman 13. ¿Cuál es su utilidad neta y su saldo?', 'El impuesto es 10. Quedan 30 netos y 3 a favor. Los anticipos no aumentan la utilidad.'],
 ['Un socio entrega madera a cambio de acciones. ¿Hay ingreso por ventas?', 'Aumentan materiales y capital. Es una operación con propietarios.'],
 ['Dos terrenos idénticos se destinan a reventa en el ciclo y a sede propia. ¿Dónde van?', 'El primero es inventario corriente. El segundo es un activo no corriente de uso prolongado.'],
 ['Se pagan 18 de una factura ya reconocida por compra de materiales. ¿Se cargan materiales otra vez?', 'Carga Proveedores 18 y abona Banco 18 si transfieres. Se extingue la deuda.'],
 ['Un préstamo de 60 llega por banco. Luego transfieres 8 de principal. ¿Qué saldo queda en la deuda?', 'Abono 60 y cargo 8 en la deuda. Saldo acreedor 52. Los movimientos de Banco tienen signo contrario.'],
 ['Se cobra por adelantado 24 por cuatro prestaciones iguales. Al cierre solo se completó una. ¿Cuánto sigue pendiente?', 'Se reconocen 6 de ingreso. El pasivo por el servicio pendiente es 18.'],
 ['Caja 20, inventario 12, equipo neto 30 y deuda 70. ¿Cuánto patrimonio hay?', '20 + 12 + 30 − 70 = −8. El signo negativo no impide el cuadre.'],
 ['Ventas 75, costo 30, administración 12, intereses 4. ¿Qué resultados obtienes antes del impuesto?', 'Bruta 45, operacional 33 y antes de impuestos 29.'],
 ['Costo 64, residual 4 y vida de 5 años. ¿Qué valor libro queda tras 18 meses completos?', 'Cuota anual 12, mensual 1. Resta 18 al costo y quedan 46.'],
 ['Ventas tiene cargos de 7 y abonos de 55. ¿Qué cifra pasa a Ganancias y cómo cierras la cuenta?', 'El saldo acreedor de 48 pasa a Ganancias. Carga Ventas y abona Resultado por 48.'],
 ['Stock inicial 9, compras 20 y costo vendido 22. Un cliente paga 6 de una venta anterior. ¿Qué cambia?', 'Queda stock 7. Por el cobro sube Banco y baja Clientes en 6. La venta no se registra dos veces.']
]

// Práctica local sin puntaje ni exposición de preguntas reservadas.
export const categoryPractice=[
 ['Una constructora obtiene una ganancia al entregar un edificio.',0,'La ganancia procede de una actividad empresarial. Para saber cuánto paga hay que revisar las reglas que se aplican a esa empresa.'],
 ['El jefe de terreno recibe su sueldo por trabajar bajo contrato.',1,'Recibe una remuneración por trabajo dependiente. Puede corresponder el Impuesto Único de Segunda Categoría.'],
 ['Una arquitecta independiente diseña personalmente un plano y emite una boleta de honorarios.',1,'Son honorarios por trabajo personal independiente. Pertenecen a la segunda categoría y siguen reglas distintas del impuesto mensual de los sueldos.'],
 ['La constructora recibe dinero del banco que deberá devolver.',2,'La constructora adquiere una deuda equivalente. Recibir el principal prestado no genera renta por sí mismo.']
]
