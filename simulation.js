// Todos los importes del caso se expresan en millones de CLP.
export const stations=[
 ['Banco','El préstamo aumenta el dinero disponible y crea una deuda por igual importe. Recibirlo no aumenta la utilidad.'],
 ['Excavadora','El equipo es un activo no corriente. La compra financiada cambia el balance. El desgaste se reconoce gradualmente.'],
 ['Bodega','Los materiales almacenados son inventario. Su compra cambia dinero por bienes.'],
 ['Vivienda','Los materiales instalados en una vivienda propia para vender siguen siendo un activo hasta la venta.'],
 ['Cuadrilla','La mano de obra directa se incorpora al costo de la vivienda. Los sueldos administrativos son gastos del período.'],
 ['Cliente','Un anticipo obliga a entregar la vivienda. La venta se reconoce aquí al transferir el control.'],
 ['Oficina','Separa los gastos administrativos del costo de venta. Para el impuesto, ajusta el resultado según las condiciones del caso.']
]
export function project(scale=1){
 const s=scale
 const log=[]
 function event(site,title,prompt,why,lines){
 const rows=lines.map(([name,n])=>[name,n*s])
 const dr=rows.filter(r=>r[1]>0).map(r=>r[0]).join(' + ')
 const cr=rows.filter(r=>r[1]<0).map(r=>r[0]).join(' + ')
 log.push({site,title,prompt,why,rows,dr,cr})
 }
 event(0,'Financiar la obra',`El banco deposita un préstamo de ${30*s} a un año. El capital inicial de ${100*s} ya está depositado.`,'El principal se devuelve. Aumentan activo y pasivo sin generar un ingreso.',[['Banco',30],['Préstamo CP',-30]])
 event(1,'Comprar maquinaria',`Adquiere una excavadora de ${60*s}. Transfiere ${20*s} y deja el saldo a un año con el proveedor.`,'Activa el precio completo. La deuda es el precio menos la transferencia.',[['Maquinaria',60],['Banco',-20],['Proveedores',-40]])
 event(2,'Recibir materiales',`Compra ocho lotes de materiales a ${5*s} cada uno. Paga todo por banco.`,'La compra aumenta el inventario disponible. Todavía no hay costo vendido.',[['Materiales',40],['Banco',-40]])
 event(3,'Construir para la venta',`Incorpora cinco lotes de ${5*s} a la vivienda propia aún sin vender.`,'Se trasladan recursos entre dos activos. Quedan tres lotes en bodega.',[['Obra en curso',25],['Materiales',-25]])
 event(4,'Pagar mano de obra',`Transfiere ${10*s} a la cuadrilla por trabajo directo en la vivienda aún en construcción.`,'El trabajo forma parte del costo de producir la vivienda y se mantiene en inventario.',[['Obra en curso',10],['Banco',-10]])
 event(5,'Recibir un anticipo',`El comprador deposita ${15*s} antes de que le entregues la vivienda.`,'El dinero entra pero la obligación de entregar sigue pendiente.',[['Banco',15],['Anticipo de cliente',-15]])
 event(5,'Entregar y cobrar',`La vivienda se termina y se transfiere por ${80*s}. Aplica el anticipo de ${15*s} y cobra la diferencia por banco. Registra solo el ingreso.`,'La venta comprende todo el precio. Se cancela el anticipo. El siguiente asiento completa la entrega.',[['Banco',65],['Anticipo de cliente',15],['Ventas',-80]])
 event(3,'Reconocer el costo',`Completa el registro de la venta. La vivienda entregada acumuló ${25*s} en materiales y ${10*s} en trabajo directo.`,'Transfiere el costo de la vivienda entregada a resultados, sin tocar los lotes que siguen en bodega.',[['Costo de ventas',35],['Obra en curso',-35]])
 event(6,'Administrar',`Paga por banco ${7*s} de gastos administrativos del período. Incluyen ${2*s} que el caso exige agregar para fines tributarios.`,'Se reconoce el gasto completo en contabilidad. El ajuste se realiza solo al determinar la base fiscal.',[['Administración',7],['Banco',-7]])
 event(1,'Registrar depreciación',`La excavadora estuvo disponible un año completo. Costo ${60*s}, residual ${10*s}, vida útil 5 años. Cuota lineal del primer año, asignada a la obra ya vendida.`,'(Costo − residual) ÷ años. La cuota de producción se lleva al costo de lo vendido. La acumulada disminuye el valor libro sin salida de dinero.',[['Costo de ventas',10],['Depreciación acumulada',-10]])
 event(6,'Determinar el IDPC',`Ventas ${80*s}, costo vendido total ${45*s}, administración ${7*s}. Agregado ${2*s}. Sin otras diferencias, créditos ni diferidos. Registra el impuesto corriente pendiente al 25% supuesto.`,'RLI = ventas − costo − administración + agregado. Multiplica la base positiva por 0,25. El impuesto queda por pagar.',[['Gasto por IDPC',7.5],['IDPC por pagar',-7.5]])
 return log
}
export function balances(step,scale=1){
 const amounts={Banco:100*scale,Capital:-100*scale}
 for(const {rows} of project(scale).slice(0,step))for(const [key,n] of rows)amounts[key]=(amounts[key]||0)+n
 const sum=(...keys)=>keys.reduce((a,k)=>a+(amounts[k]||0),0)
 const assets=sum('Banco','Maquinaria','Depreciación acumulada','Materiales','Obra en curso')
 const liabilities=-sum('Préstamo CP','Proveedores','Anticipo de cliente','IDPC por pagar')||0
 const sales=-sum('Ventas')||0,cost=sum('Costo de ventas'),admin=sum('Administración'),tax=sum('Gasto por IDPC')
 const gross=sales-cost,before=gross-admin,net=before-tax
 return {amounts,assets,liabilities,equity:100*scale+net,sales,cost,admin,tax,gross,before,net,base:before+(step>=9?2*scale:0)}
}
export function wear(year,scale=1){
 return {cost:60*scale,charge:year?10*scale:0,total:year*10*scale,book:(60-year*10)*scale}
}
