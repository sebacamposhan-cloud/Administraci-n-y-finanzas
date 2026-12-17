import {accounts,classes} from './ledger.js'

// Los alias sirven para reconocer siglas, plurales y términos equivalentes.
const definitions=`Multa no deducible|multas no deducibles|Sanción que la empresa debe pagar y que la ley no permite restar para calcular la renta imponible. Si ya redujo la utilidad contable, se suma de vuelta solo al calcular la base.
Multa|multas|Sanción en dinero por incumplir una obligación. Para saber si afecta la base tributaria, hay que revisar el tipo de multa y la norma aplicable.
Deducible|deducibles,deducir,deducirse|Que la ley permite restar al calcular la base de un impuesto, si se cumplen sus requisitos.
Agregado|agregados,agregar,reincorporar|Ajuste que aumenta la renta tributaria. Si restaste $100 de un gasto no permitido, sumar $100 anula esa rebaja.
Deducción|deducciones,deducir|Rebaja autorizada al calcular la base. Por ejemplo, se retira un ingreso ya contabilizado que la ley excluye. No se descuenta dos veces el mismo gasto.
Renta líquida imponible|RLI|Resultado tras ajustar la utilidad contable según la ley. En el régimen general, sobre la RLI positiva se calcula el IDPC.
Base imponible|base tributaria,base afecta|Monto al que se aplica la tasa de un impuesto. Si la tasa es 25 % y la base es $100, el impuesto es $25.
Utilidad contable|resultado contable,utilidad antes de impuestos|Resultado que muestran los registros de la empresa antes de los ajustes tributarios. Puede ser distinto de la renta sobre la que se paga impuesto.
Impuesto de Primera Categoría|IDPC,primera categoría|Impuesto chileno que grava principalmente rentas empresariales y del capital, según las reglas aplicables.
Segunda categoría|impuesto único de segunda categoría|Clasificación chilena de rentas del trabajo personal. Incluye sueldos y honorarios, con reglas tributarias diferentes.
Impuesto|impuestos,tributo,tributos|Pago obligatorio que establece la ley para financiar al Estado.
Renta|rentas|Ganancia, beneficio o aumento de riqueza. Un préstamo por sí mismo no genera renta porque debe devolverse.
Gravar|grava,gravado,gravada,afecto,afecta|Someter un monto a un impuesto. La ley determina qué se grava y las exenciones aplicables.
Honorarios|boleta de honorarios|Remuneración por un servicio independiente, como el diseño de un plano por una arquitecta.
Conciliación tributaria|conciliación,conciliar,conciliando|Comparación entre contabilidad y reglas fiscales para ajustar la utilidad hasta obtener la base tributaria.
Gasto aceptado|gastos aceptados|Gasto que cumple los requisitos legales para rebajarse en el ejercicio. Si ya se restó correctamente, no se vuelve a descontar.
Gasto rechazado|gastos rechazados,gasto no aceptado,gasto no deducible|Desembolso cuya rebaja tributaria no se admite total o parcialmente. Su tratamiento depende del motivo y de quién se beneficia.
Respaldo|respaldado,acreditar,acreditado|Pruebas del monto, el motivo y el destino de una operación. Pueden incluir factura, contrato y registro de entrega.
Régimen general|régimen tributario,régimen,regímenes|Conjunto de reglas tributarias de la empresa. En el régimen general la base se determina ajustando el resultado contable.
Pro Pyme General|pro pyme|Régimen para empresas que cumplen los requisitos legales, con reglas simplificadas de determinación de renta e IDPC empresarial.
Pro Pyme Transparente||Régimen en que la empresa queda liberada del IDPC y los propietarios tributan por la renta que se les asigna.
Año comercial||Período en que se genera la renta. La renta de 2025 suele declararse en 2026.
Año tributario||Año en que corresponde declarar las rentas del año comercial anterior.
Tasa|tasas,porcentaje|Proporción que se aplica a una cantidad. Para usar 27 % en una multiplicación, divide 27 por 100 y usa 0,27.
Crédito tributario|créditos tributarios,antes de créditos|Monto que la ley permite descontar del impuesto una vez calculado, sujeto a condiciones y límites.
Pago provisional mensual|PPM,pagos provisionales mensuales,anticipos mensuales|Dinero adelantado al fisco durante el año. Al liquidar el impuesto anual se descuenta lo adelantado.
Fisco|fiscal,fiscales|El Estado en su función de recaudar y administrar recursos públicos. Fiscal también significa relativo a impuestos.
Imputar|imputar,imputan,imputables,imputación|Aplicar un importe a una obligación. Imputar $30 de anticipos a un impuesto de $80 deja $50 pendientes.
Saldo a favor|excedente|En estos ejercicios, lo que se anticipó de más una vez cubierto el impuesto.
Saldo por pagar|saldo pendiente,saldo a pagar|Importe que falta pagar después de descontar lo ya cubierto.
Devengo|devengar,devengado,devenga|Reconocer un hecho cuando nace el derecho o la obligación, aunque el cobro o pago ocurra después.
Impuesto corriente|impuesto del período|Impuesto que corresponde a la renta tributaria del ejercicio. Puede diferir del dinero pendiente de pago.
Liquidación|liquidar|Cálculo que compara la obligación con pagos y créditos para saber cuánto queda pendiente o a favor.
Máx|máximo|Elige el mayor valor. Máx(0, −5) vale 0 y Máx(0, 8) vale 8.
Ejercicio contable|ejercicio anterior,ejercicio que,ejercicio comercial|Período por el que se preparan las cuentas de la empresa, habitualmente un año.
Cuenta contable|cuenta,cuentas|Registro que agrupa movimientos de un elemento concreto, como Banco o Proveedores.
Asiento contable|asiento,asientos|Registro de una operación indicando las cuentas que cambian y los importes al Debe y al Haber.
Partida doble||Cada operación registra el mismo importe total al Debe y al Haber, incluso si intervienen varias cuentas.
Activo|activos|Recurso controlado por la empresa que puede generar beneficios, como dinero, equipos o derechos de cobro.
Pasivo|pasivos|Obligación de entregar recursos o cumplir una prestación por algo que ya ocurrió.
Patrimonio|patrimonial|Participación de los dueños después de restar todas las deudas a los activos.
Capital|capital aportado,capital social|En patrimonio, son aportes de los dueños. En un préstamo, capital es el monto prestado sin intereses. En inversiones, son los recursos que generan rendimientos.
Aporte|aportes,aportado|Recurso que entrega un propietario a la empresa como capital. No es una venta.
Ingreso|ingresos|Valor ganado al vender, prestar servicios u obtener rendimientos. Puede reconocerse antes de cobrar.
Costo|costos|Valor de los recursos usados para adquirir o producir un bien o servicio. Puede permanecer como activo hasta su venta.
Costo de ventas|costo vendido,costo de lo vendido|Costo de los bienes o servicios ya vendidos. Si vendes por $100 algo que costó $60, el costo de ventas es $60.
Gasto|gastos|Consumo de recursos del período que reduce el resultado, como el arriendo administrativo o los intereses devengados.
Gasto financiero|gastos financieros,intereses financieros|Costo de financiarse, como el interés de una deuda. Devolver el principal del préstamo solo reduce la deuda.
Utilidad|utilidades,ganancia,ganancias|Resultado positivo que queda al restar los costos y gastos correspondientes de los ingresos.
Pérdida|pérdidas|Resultado negativo cuando los costos y gastos superan los ingresos del período.
Dividendo|dividendos|Parte de las ganancias que se acuerda distribuir a los dueños. Reduce patrimonio.
Préstamo|préstamos|Dinero u otro recurso que se recibe con obligación de devolverlo. El principal es el importe prestado.
Interés|intereses|Precio por usar dinero durante un tiempo. Quien pide prestado paga intereses y quien presta puede ganarlos.
Anticipo|anticipos,adelanto,adelantos|Pago previo al cumplimiento. Quien paga obtiene un derecho y quien cobra asume una obligación.
Inventario|inventarios,existencias,stock,bodega|Bienes que se mantienen para vender o para consumir en producción. Incluye viviendas en construcción destinadas a venta.
Activo fijo|propiedades planta y equipo|Bien que la empresa utiliza durante varios períodos en lugar de adquirirlo para revenderlo.
Valor residual|residual|Importe que se espera recuperar por el bien al terminar su vida útil, descontando costos de disposición.
Vida útil|años de uso|Tiempo o capacidad de uso que se espera obtener del activo.
Depreciación|deprecia,depreciar,depreciable|Distribución del importe que se espera consumir de un bien durante su vida útil.
Depreciación acumulada||Suma de todas las cuotas reconocidas hasta la fecha. Reduce el valor del activo en el balance.
Valor libro|valor en libros|Monto registrado del activo después de descontar la depreciación acumulada y otras rebajas aplicables.
Deterioro||Pérdida de valor que se reconoce cuando el importe registrado supera lo que se espera recuperar del activo.
Debe|débitos,débito,cargar,cargos,carga|Columna izquierda de la cuenta. Allí aumentan activos, costos y gastos, y disminuyen pasivos, patrimonio e ingresos.
Haber|abonos,abonar,crédito contable,abono|Columna derecha de la cuenta. Allí aumentan pasivos, patrimonio e ingresos, y disminuyen activos, costos y gastos.
Saldo deudor|deudor|Diferencia positiva cuando la suma del Debe supera la del Haber.
Saldo acreedor|acreedor|Diferencia positiva cuando la suma del Haber supera la del Debe.
Balance general|balance,estado de situación financiera|Informe de activos, pasivos y patrimonio a una fecha concreta.
Estado de resultados|EERR|Informe que explica la ganancia o pérdida de un período a partir de ingresos, costos y gastos.
Ciclo normal|ciclo operativo|Tiempo que transcurre desde que la empresa adquiere recursos para producir hasta que cobra las ventas.
Activo corriente|activos corrientes|Recursos que se realizan o consumen en el ciclo normal o el corto plazo, incluido el efectivo disponible.
Activo no corriente|activos no corrientes|Recursos de uso o recuperación prolongada, como una oficina propia de uso permanente.
Pasivo corriente|pasivos corrientes,corto plazo,CP|Obligaciones del ciclo normal o exigibles a corto plazo, como una factura que vence en 30 días.
Pasivo no corriente|largo plazo,LP|Deuda que la empresa tiene derecho a diferir más de doce meses y no corresponde liquidar en el ciclo normal.
Ventas netas||Ventas después de devoluciones y descuentos comerciales.
Utilidad bruta|margen bruto|Ventas netas menos costo de ventas. Aún faltan los gastos de administración y venta.
Resultado operacional|utilidad operacional|Margen bruto menos gastos de operación en el esquema básico. Mide el desempeño de la actividad principal.
Utilidad neta|resultado neto|Resultado final después de todos los costos, gastos e impuestos del período.
Utilidades retenidas|ganancias acumuladas|Resultados que permanecen en el patrimonio después de las distribuciones a propietarios.
Cierre|cerrar|Proceso que determina el resultado del período y lo incorpora al patrimonio para iniciar el siguiente ejercicio.
Balance de ocho columnas|ocho columnas|Hoja que organiza sumas, saldos y la distribución de cada cuenta entre balance y resultados.
Amortización|amortizar|En una deuda, amortizar es devolver el principal. Para un activo intangible de vida limitada, es distribuir su costo durante los períodos en que se consume.
Principal|monto prestado|Importe del préstamo sin intereses. Devolverlo cancela deuda sin crear un gasto nuevo.
A crédito|compra a crédito,venta a crédito|La entrega se realiza ahora y el pago queda para después. El vendedor tiene un derecho de cobro y el comprador una obligación.
Al contado|compra al contado,venta al contado|El pago se realiza al efectuar la operación, en efectivo o por otro medio inmediato como una transferencia.
Ingreso excluido|ingreso que la ley excluye,ingreso excluido|Ingreso que aparece en las cuentas pero que una norma deja fuera de la base que estás calculando.
Desembolso|desembolsos|Salida de dinero. Puede servir para pagar un gasto, adquirir un activo o cancelar una deuda anterior.
Base de caja||Criterio que reconoce los flujos en la fecha del cobro o pago.
Correctora de activo|cuenta correctora|Cuenta que rebaja el importe de un activo. La depreciación acumulada es un ejemplo.`

const plainTerm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const glossaryMap=new Map()
function defineTerm(label,aliases,description){
 const key=plainTerm(label)
 if(!glossaryMap.has(key))glossaryMap.set(key,{label,description,keys:[...new Set([label,...aliases.split(',')].filter(Boolean).map(plainTerm))]})
}
for(const row of definitions.split('\n'))defineTerm(...row.split('|'))
for(const a of accounts)defineTerm(a.name,'',classes[a.k]+' · '+a.desc+'. Aumenta al '+a.side+'.')
export const glossary=[...glossaryMap.values()]

export function pageTerms(text){
 // El verbo «debe» en una frase no designa la columna del asiento.
 const body=' '+plainTerm(text.replace(/\bdebe\b/g,''))+' '
 return glossary.filter(term=>term.keys.some(k=>body.includes(' '+k+' ')))
}
export function findTerms(local,input){
 const key=plainTerm(input)
 if(!key)return local
 const rank=t=>Math.min(...t.keys.map(k=>k===key?0:k.startsWith(key)?1:k.includes(key)?2:3))
 return glossary.filter(t=>rank(t)<3).sort((a,b)=>rank(a)-rank(b)||Number(local.includes(b))-Number(local.includes(a)))
}

export function mountGlossary(article,context){
 const layout=document.createElement('div')
 layout.className='study-layout'
 article.before(layout)
 const panel=document.createElement('details')
 panel.className='glossary'
 panel.open=article.id!=='construction'&&matchMedia('(min-width: 981px)').matches
 panel.innerHTML=`<summary>Diccionario</summary>
 <input type="search" aria-label="Buscar término" placeholder="Buscar término…" autocomplete="off">
 <small role="status"></small><div class="term-list"></div>`
 layout.append(panel,article)
 const search=panel.querySelector('input'),status=panel.querySelector('small'),list=panel.querySelector('.term-list')
 function display(){
 const local=pageTerms(context())
 const terms=findTerms(local,search.value)
 const query=plainTerm(search.value)
 status.textContent=!query?'En esta página · '+terms.length:terms.length?'Resultados del diccionario · '+terms.length:'Sin coincidencias. Prueba otra palabra.'
 list.replaceChildren()
 for(const [i,term] of terms.entries()){
 const item=document.createElement('details')
 const title=document.createElement('summary'),description=document.createElement('p')
 title.textContent=term.label
 description.textContent=term.description
 item.append(title,description)
 item.open=!!query&&i===0
 item.addEventListener('toggle',()=>{
 if(item.open)for(const other of list.querySelectorAll('details[open]'))if(other!==item)other.open=false
 })
 list.append(item)
 }
 list.scrollTop=0
 }
 search.oninput=display
 panel.addEventListener('toggle',()=>{if(panel.open)display()})
 display()
 return display
}
