# Auditoría de aprendizaje y funcionamiento

La revisión cubre las tres rutas, la práctica libre, las lecciones, el diccionario, el laboratorio, los asientos, la corrección, los exámenes y el progreso local. La prioridad fue evitar que una respuesta correcta se penalice o que un error se dé por aprendido.

## Hallazgos y correcciones

| Impacto | Qué podía pasar | Cambio aplicado |
|---|---|---|
| Alto | Fallar la primera pregunta de Fundamentos y acertar la segunda podía borrar el primer error del repaso. | Cada pregunta conserva su último intento y su propia racha. Repetir un acierto en menos de 24 horas no aumenta el intervalo. |
| Alto | El repaso podía ofrecer otra pregunta del mismo tema y mostrar siempre la alternativa correcta en la misma posición. | Se recupera la pregunta pendiente y se mezclan las alternativas. «Practicar mis errores» se limita al test abierto, incluidas omisiones. |
| Alto | Una corrección sobre un ingreso excluido explicaba depreciación. | Se revisaron 54 conceptos de aplicación en sus dos variantes. La explicación identifica el hecho del enunciado que determina la respuesta. |
| Alto | El primer asiento guiado se podía aprobar sin ingresar nada. | Primero se completan los montos, luego también la clasificación y finalmente el asiento entero. |
| Alto | Al borrar los datos de una tabla, seguía figurando como completa. Al elegir «No sé», podía aparecer un signo de interrogación en la primera celda. | Se distinguen respuestas vacías, parciales, omitidas y completas. La entrega advierte si quedan pendientes. |
| Alto | Las ventas de un caso de balance consumían 27 de existencias antes de comprar 10, con solo 20 iniciales. | Se sitúa la compra antes de las ventas. Así hay 30 disponibles y quedan 3. Los montos del ejercicio se expresan en miles de pesos. |
| Alto | Al importar una corrección antigua se podía evaluar con las alternativas de una edición posterior. | Se comprueban tipos, preguntas y etapas antes de sustituir el progreso. Se conservan enunciados y claves de alternativas antiguas compatibles. Se recalculan las notas. |
| Medio | «Sin responder» usaba las preguntas mostradas y «Con errores» conservaba errores ya corregidos. | Los filtros consultan la última respuesta de cada pregunta. Las omisiones y los intentos incompletos siguen disponibles para practicar. |
| Medio | Algunas combinaciones de materia y dificultad no ofrecían preguntas aunque existiera un nivel de esa dificultad. | La práctica incorpora las 30 preguntas iniciales y respeta la dificultad de las rutas. Las 27 combinaciones tienen al menos 10 preguntas sin otros filtros. |
| Medio | Un error de clasificación podía abrir una lectura sobre Debe y Haber. | Se corrigieron enlaces de repaso por concepto y se agregó la vuelta a la pregunta revisada. Se ampliaron explicaciones de vencimientos, patrimonio, costos y cuentas correctoras. |
| Medio | Los resultados de asientos mostraban valores separados por barras, sin distinguir claramente las columnas. | La comparación muestra cuenta, clase, Debe y Haber. La evaluación admite filas en cualquier orden, tildes omitidas y alias reconocidos. |
| Medio | Un teclado solo numérico podía impedir escribir pérdidas. Los cálculos a veces saltaban directamente al total. | Se permite el signo negativo y se muestran sustituciones numéricas en los 36 modelos. Los casos integrados especifican qué entregar y explican los pasos. |
| Medio | Al regresar a Asientos podía perderse la selección del caso pendiente. | Se recuperan el caso pendiente y el filtro. Si ya se resolvió, se prioriza otro pendiente dentro del filtro. |
| Medio | Un error de lectura del almacenamiento podía bloquear el inicio. | La aplicación permite seguir en memoria y advierte que hay que exportar para conservar el trabajo. |

## Ejemplo de la corrección revisada

Si la utilidad contable de $100 incluye $15 de un ingreso que la ley excluye, esos $15 ya aumentaron el resultado. Para que queden fuera del impuesto se restan una vez. Sin otros ajustes, la renta líquida imponible es $100 − $15 = $85. Un agregado haría subir la base a $115 y produciría el efecto contrario.

## Verificación

- Ejecutar `node --test` para repetir las 30 pruebas automatizadas. `audit.test.js` incluye las pruebas nuevas de regresión y aritmética.
- El banco tiene 521 preguntas principales, 30 iniciales adicionales y 234 reservadas. Las comprobaciones de estructura verifican claves, tipos y disponibilidad de explicaciones. Se contrastaron 51 problemas a partir de sus enunciados, 36 modelos de cálculo en cuatro escalas y 48 resultados de fórmulas directas e inversas. Las cifras coincidieron.
- En Chromium local se probaron anchos de 390 y 1366 píxeles. Se recorrieron 36 lecciones, 27 niveles y 72 casos de asientos invirtiendo filas. En Dominio integral y Simulacro final se completaron las 45 preguntas de cada examen con las claves de prueba y se recuperaron las notas tras importar el respaldo. Se comprobaron el diccionario, el repaso individual, la recarga durante un test y la importación de un respaldo válido y de otro dañado.
- Para repetir la verificación en la interfaz, falla una pregunta de Fundamentos, acierta otra y entrega. Practica los errores y comprueba que reaparece la primera. En un asiento borra todas las celdas, recarga y comprueba que sigue pendiente. Exporta el historial e importa una copia con una fila incompleta en su estructura. Debe rechazarse sin cambiar el historial.
- Ejecutar `node portable.mjs` después de editar los módulos. Los archivos `index.html` y `Obra.html` deben ser idénticos.

## Alcance y límites

La verificación automática de las claves y los enlaces no demuestra que cada distractor sea inequívoco ni que una persona pueda responder todo después de leer. Para comprobar la transferencia conviene observar el primer intento ante casos nuevos y el recuerdo varios días después. Los reintentos de las mismas preguntas sirven para corregir errores y no desbloquean etapas.

Las tasas de los ejercicios son supuestos didácticos. Esta revisión no certifica la normativa vigente ni reemplaza el material oficial del curso. El progreso sigue dependiendo del navegador. Los borradores de Asientos se mantienen durante la visita, pero tras recargar se recuperan el caso y los casos completados, sin las celdas a medio llenar. Las pruebas de interfaz se ejecutaron en Chromium, sin validación en equipos físicos o Safari.
