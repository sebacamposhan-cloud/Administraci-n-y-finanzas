import {bank,shuffle,types} from './bank.js'

// Cada fila introduce un concepto antes de pedir que se aplique en un caso.
const foundations=[
`¿Qué es el Impuesto de Primera Categoría (IDPC) en Chile?|Un impuesto sobre rentas del capital y de actividades empresariales|Un impuesto al consumo en cada compra|Un descuento de salud sobre el sueldo|Una constructora puede generar renta al ejecutar obras. El IDPC grava la renta afecta según su régimen.
¿Qué distingue la primera de la segunda categoría en la Ley sobre Impuesto a la Renta?|El origen de la renta, empresarial o de capital frente al trabajo personal|La primera se cobra en enero y la segunda en febrero|La primera corresponde a empresas grandes y la segunda a pequeñas|La utilidad de una constructora puede ser de primera categoría. El sueldo de su capataz corresponde a segunda categoría.
¿Qué es la base imponible?|El monto sobre el que se aplica la tasa|El porcentaje que se cobra|El dinero ya pagado al fisco|Si se aplica un 25 % a $100.000, la base son los $100.000.
¿Qué significa RLI al estudiar el IDPC?|Renta líquida imponible|Recaudación legal inicial|Renta libre de impuestos|En el régimen general es la renta tributaria que resulta tras ajustar el resultado contable.
¿Qué indica la tasa del IDPC?|La proporción de la base afecta que corresponde al impuesto|La cantidad de meses que dura el negocio|El total de ingresos del año|Una tasa supuesta de 25 % equivale a 25 de cada 100 de base positiva.
¿Para qué sirven los pagos provisionales mensuales (PPM)?|Para adelantar parte del impuesto anual|Para reducir las ventas registradas|Para repartir utilidades entre los socios|Se abonan durante el año y se descuentan al liquidar el impuesto.
¿Qué es un agregado tributario?|Un ajuste que aumenta la base respecto del resultado contable|Una cuota de impuesto pagada por adelantado|Una rebaja de la tasa|Si la empresa restó una multa de $10.000 que la ley no acepta, suma esos $10.000 al calcular la base. Si nunca la restó, no hay rebaja que corregir.
¿Qué hace una deducción tributaria al calcular la renta imponible?|Reduce la base cuando la ley permite la rebaja|Aumenta la tasa del impuesto|Registra un pago al fisco|Si un ingreso de $5.000 aumentó la utilidad y la ley lo excluye de la base, réstalo antes de aplicar la tasa. Los anticipos se descuentan después.
¿Qué significa devengar el impuesto anual?|Reconocer la obligación en el ejercicio que la genera|Esperar a pagarlo para reconocer el gasto|Dividir la utilidad entre los socios|Una obligación generada en diciembre puede pagarse en abril sin cambiar el año del gasto.
¿Cuándo queda un saldo de IDPC por pagar si solo se descuentan PPM?|Cuando el impuesto supera los anticipos|Cuando los anticipos superan el impuesto|Cuando ambos montos coinciden|Si debes 100 y adelantaste 60, aún debes 40. Si adelantaste 120, quedan 20 a favor.`,
`¿Qué es una cuenta contable?|Un registro de movimientos de una misma partida|Un listado exclusivo de ventas|El contrato de una cuenta bancaria|Banco, Capital y Proveedores son cuentas distintas que agrupan movimientos de cada elemento.
¿Qué es un activo?|Un recurso económico que controla la empresa|Una obligación con terceros|Un retiro de los propietarios|El efectivo, las máquinas y el derecho a cobrar una factura son recursos de la empresa.
¿Qué es un pasivo?|Una obligación presente de entregar recursos|Un bien disponible para venta|Un aporte de los socios|Una deuda con proveedores exige entregar dinero en el futuro.
¿Qué representa el patrimonio?|La parte de los activos que queda después de restar las obligaciones|El total de dinero depositado|Todas las deudas de la empresa|Los dueños tienen una participación residual. Si hay activos por 100 y deudas por 40, el patrimonio es 60.
¿Qué es un ingreso por servicios?|Lo ganado al prestar un servicio|Todo dinero recibido en préstamo|Todo aporte de un socio|El servicio genera ingreso cuando se cumple, incluso si se cobra después.
¿Qué es un gasto del período?|Un consumo de recursos que reduce el resultado del período|Todo pago de una deuda anterior|Todo retiro de los socios|La luz consumida en la oficina es gasto aunque todavía se deba.
¿Qué es el costo de ventas?|El costo de los bienes que ya se vendieron|El precio cobrado al cliente|El valor de toda la mercadería aún en bodega|La mercadería sin vender es inventario. Al venderla su costo pasa al resultado.
¿Qué significa cargar una cuenta?|Anotar un importe en el Debe, a la izquierda|Anotar un importe en el Haber|Aumentar siempre una deuda|Cargar un activo lo aumenta. Cargar un pasivo lo disminuye.
¿Qué significa abonar una cuenta?|Anotar un importe en el Haber, a la derecha|Escribir un importe en el Debe|Recibir siempre dinero|Un abono aumenta un pasivo y disminuye un activo.
¿Qué exige la partida doble en cada asiento?|Que el total del Debe sea igual al total del Haber|Que haya exactamente dos filas|Que todas las cuentas sean activos|Puede haber varias cuentas en cada columna. Lo que debe coincidir es la suma de los importes.`,
`¿Qué muestra el balance general?|Los recursos, deudas y patrimonio en una fecha|Las ventas de todo el año únicamente|Solo los cobros y pagos del mes|El balance permite ver qué tiene y qué debe la empresa en una fecha concreta.
¿Qué muestra el estado de resultados?|Los ingresos, costos y gastos de un período|El saldo bancario en una fecha|Solo las deudas vigentes|Explica cómo se obtuvo una utilidad o pérdida durante un intervalo de tiempo.
¿Qué igualdad deben cumplir los totales del balance?|Activo = Pasivo + Patrimonio|Activo = Pasivo − Patrimonio|Patrimonio = Pasivo + Activo|Los recursos se financian con obligaciones frente a terceros y con patrimonio.
¿Qué significa que un activo sea corriente?|Se espera utilizarlo o convertirlo en dinero en el corto plazo o ciclo normal|Es un bien que siempre dura más de diez años|Es una deuda que vence pronto|La mercadería que se venderá en el ciclo normal y una factura por cobrar en un mes son ejemplos.
¿Qué caracteriza a una deuda corriente?|Debe liquidarse en el corto plazo o en el ciclo normal|Ya se pagó por completo|Es un aporte permanente de capital|Una factura de proveedor a pagar en treinta días es un pasivo corriente.
¿Qué es la utilidad bruta?|Lo que queda de las ventas netas al descontar el costo de ventas|El efectivo disponible en Banco|La utilidad después de impuestos|Este margen permite ver cuánto queda para cubrir administración, ventas y otros gastos.
¿Qué mide el resultado operacional?|El desempeño de la actividad principal tras sus costos y gastos operacionales|La suma de los préstamos recibidos|Solo las ventas cobradas|En el esquema básico, de la utilidad bruta se descuentan administración y ventas.
¿Qué es la utilidad neta?|La ganancia final después de costos, gastos e impuestos|El valor de las ventas antes de costos|El dinero aportado por los socios|El resultado final puede ser positivo aunque falte cobrar facturas.
¿Para qué se registra la depreciación de un equipo?|Para distribuir su importe depreciable durante su vida útil|Para registrar una nueva compra cada año|Para pagar las cuotas del préstamo|Se reconoce el consumo del equipo en el tiempo, incluso si se pagó al contado.
¿Qué son las utilidades retenidas?|Ganancias acumuladas que permanecen en el patrimonio|Impuestos pendientes de pago|Efectivo reservado obligatoriamente en el banco|Las ganancias que se conservan en la empresa pueden estar invertidas en distintos activos.`
].map((text,m)=>text.split('\n').map((line,i)=>{
 const [p,v,b,c,e]=line.split('|')
 return {id:'L'+m+'-'+i,m,t:0,d:0,f:'Fundamentos',p,v,opts:[v,b,c],e,source:'Fundamentos por materia',origin:'Original',intro:true}
}))

// Selección explícita por contenido. Los identificadores del banco son persistentes.
const curriculum=[
 [
 '0 6 8 10 12 14 16 18 20 22','24 26 28 30 34 228 F2-0 F4-0 F5-0 F7-0',
 '219 222 223 224 229 230 234 237 238 5','7 9 11 13 15 17 19 21 23 27','25 29 31 33 35 235 236 F2-1 F4-1 F6-1',
 '36 37 39 40 51 53 243 244 245 246','38 41 42 43 44 45 46 47 48 49','50 52 256 257 258 259 260 381 382 383'
 ],[
 '72 74 76 78 80 82 84 86 88 90','92 94 96 98 100 102 104 106 F10-0 F14-0',
 '274 275 276 277 278 279 280 281 282 283','299 300 301 302 303 304 305 306 307 313','365 368 371 374 377 380 103 105 F14-1 F15-1',
 '405 406 407 408 108 109 111 112 113 114','116 117 118 119 120 121 122 123 125 126','110 115 124 127 133 138 142 F13-2 F14-2 F15-2'
 ],[
 '144 146 148 150 152 154 156 158 160 162','164 166 168 170 172 174 176 178 F20-0 F22-0',
 '324 325 326 327 328 329 330 331 332 145','147 149 151 153 155 157 159 161 163 165','167 169 171 173 175 177 179 364 F22-1 F23-1',
 '180 181 182 183 184 185 186 187 188 189','190 191 192 193 194 195 196 197 340 346','350 356 361 395 396 397 398 399 400 401'
 ]
]
const pathBank=new Map(bank.map(q=>[q.id,q]))
export const paths=curriculum.flatMap((units,m)=>[foundations[m],...units.map(ids=>ids.split(' ').map(id=>pathBank.get(id.startsWith('F')?id:'B'+id)))])
// En práctica libre se usa el nivel que la ruta asigna a cada pregunta.
const pathDifficulty=new Map(paths.flatMap((qs,k)=>qs.map(q=>[q.id,k%3])))
export const practiceBank=[...bank,...foundations.flat()].map(q=>({...q,d:pathDifficulty.get(q.id)??q.d}))
export const stageName=k=>types[Math.floor(k%9/3)]+' · Nivel '+(k%3+1)
export function stageQuestions(k){
 return paths[k].map(q=>({...q,d:k%3,opts:q.opts?shuffle(q.opts):undefined}))
}
export function stagePass(run,score){
 const qs=paths[run.stage]
 return run.level===-1&&score>=90&&qs?.length===run.list.length&&qs.every((q,i)=>q.id===run.list[i].id)
}
export function pathProgress(results){
 const passed=new Set(results.filter(r=>r.pass&&Number.isInteger(r.stage)).map(r=>r.stage))
 return [0,1,2].map(m=>{
 let i=0
 while(i<9&&passed.has(m*9+i))i++
 return i
 })
}
