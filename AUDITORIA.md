# Auditoría de la edición de estudio

Este documento conserva las cifras de la edición inicial. La [auditoría de aprendizaje y funcionamiento](AUDITORIA_APRENDIZAJE.md) recoge las comprobaciones y cifras actualizadas.

## Material consultado

- Julio Gálvez B. y Vivian Clarke L., Contabilidad financiera para dirección de empresas, UC, 2013. PDF aportado por el estudiante. I, pp. 87–88, ejercicios 1–4 sobre estados, saldos, entidad y medición. II, pp. 139–140, ejercicios 1–4 sobre mayor, anticipos, terrenos, inventario y costo inicial. III, pp. 205–206, ejercicios 1–4 sobre devengo, cierre, columnas y depreciación. IX, pp. 604–607, secciones 2.4–2.4.3 sobre modelos históricos, anticipos, devengo y conciliación. Las preguntas son adaptaciones y desarrollos propios. La comparación histórica del capítulo IX no describe la vigencia actual. Localizador del ejemplar indicado por el estudiante: https://ftpeauc.integralit.cl/mbauc/files/jgalvez/Libro/Libro-Contabilidad-JulioGalvez-2013.pdf
- Pauta I2 AyF, segundo semestre 2024, sección Contabilidad. Las operaciones de marzo y las tareas de diario, mayor y estados orientan las prácticas. Se excluyeron evaluación de inversiones y otros temas ajenos.
- Solución Ayudantía 6 AyF, Ejercicio 2, B1:B10. La fórmula en B8 descuenta 3 millones rotulados no deducibles. B9 resta la amortización y B10 aplica 25% a 172 millones. Suponiendo 5 millones de rendimientos íntegramente afectos, gastos adicionales sin duplicación, agregado obligatorio de esos 3 millones y amortización admitida de 10, la base sería 175 millones e IDPC 43,75 millones frente a 43. El régimen y año no se infieren del archivo. Se excluyeron las otras hojas.
- Pauta Examen AyF OBS JU, P2, filas 1–40. En fila 37 aparecen existencias negativas por 1,7 millones pese al cuadre. No se conoce si faltaba un saldo inicial. Se elaboró una reconstrucción con aporte de inventario explícito. Se separaron ingresos y costos de patrimonio. Se excluyeron materias fuera del alcance.
- Administracion_Finanzas_contenido.zip. Inspección de los 150 ítems, recomputación por tipo de los 51 numéricos con coincidencia de las claves, conservación de 148 como originales previos y exclusión de IDPC-011 y 012 por tasas sin contraste oficial. Se conservan los identificadores previos en la revisión. Se adaptó la sección de tasas de las 15 lecturas. Las fuentes citadas por el banco previo son referencias declaradas, pendientes de cotejo independiente.

## Banco

El núcleo editorial corresponde a bank.slice(0,250). La etiqueta Adaptación identifica transformaciones de ejercicios, ejemplos y problemas de los materiales, incluidas preguntas de revisión conceptual y distintas incógnitas de un caso. No son 150 enunciados independientes encontrados literalmente en publicaciones. Los adjuntos privados no tienen URL pública ni paginación estable, se identifican por hoja, fecha o sección. Original incluye contenido de IA previo y nuevo. Las variantes numéricas de un procedimiento no acreditan por sí solas competencias nuevas.

| Materia | Teoría | Aplicación | Ejercicios | Adaptaciones | Originales |
|---|---:|---:|---:|---:|---:|
| Impuesto |34|29|71|76|58|
| Cuentas |33|69|40|56|86|
| Estados |29|28|66|57|66|

409 principales, más 162 preguntas reservadas y casos integrados parametrizados. Hay 122 cuentas y 317 operaciones para practicar asientos. La clasificación tiene 300 situaciones independientes, generadas con 15 patrones aplicados a 40 insumos y equipos. No representan 300 competencias distintas. Se añaden ejercicios de naturaleza y presentación. El conjunto reservado incluye variaciones de familias enseñadas. Los criterios de preparación y tiempos son experimentales. No se dispone del formato oficial del disciplinar.

## Validación y límites

Pruebas Node en engine.test.js. Verifican integridad, distribución del núcleo, claves disponibles, asientos, selección, umbrales y 500 variantes integradas. Comprobaciones en Chromium de navegación, práctica guiada, persistencia tras recarga, exportación/importación, expiración simulada y ancho de 390 píxeles. Las pruebas estructurales no sustituyen una revisión docente independiente de cada distractor.

Las solicitudes a la UC y al SII devolvieron 403. El PDF del libro se leyó localmente. Quedan pendientes el contraste externo de las tasas, la tabla de vida útil y la legislación consolidada. Las tasas, períodos de depreciación y ajustes dados en problemas son supuestos didácticos. No usar para declaraciones reales. No se consultaron clases completas de Canvas.

En el núcleo de 250 se atribuyen 108 adaptaciones al libro (36 por materia), 14 a Ayudantía 6, 17 a I2 y 11 al examen P2. Los cien restantes son originales. Hay preguntas que comparten ejemplo de base. Las hojas de laboratorio se probaron con 100 variantes que concilian patrimonio y resultado.

## Cobertura de las lecturas

Cada pregunta tiene un apartado principal. En casos integrados se presuponen los apartados anteriores de la materia. La práctica de cada lectura selecciona únicamente del banco principal. Los temas del simulacro se enseñan sin presentar sus enunciados reservados durante el estudio.

| Materia | Guía | Principales | Reserva |
|---|---|---:|---:|
| Impuesto de primera categoría | Qué hecho genera la obligación | 12 | 6 |
| Impuesto de primera categoría | Año comercial, régimen y porcentajes | 13 | 7 |
| Impuesto de primera categoría | Reconstruir la base en ambos sentidos | 37 | 11 |
| Impuesto de primera categoría | Ajustar solo la diferencia | 31 | 12 |
| Impuesto de primera categoría | Del impuesto anual al pago | 41 | 18 |
| Clasificación de cuentas | Reconocer el elemento económico | 17 | 12 |
| Clasificación de cuentas | Plazos y destino del bien | 23 | 8 |
| Clasificación de cuentas | Traducir la operación al catálogo | 33 | 5 |
| Clasificación de cuentas | Construir el asiento y calcular el saldo | 57 | 21 |
| Clasificación de cuentas | Distinguir compra, consumo y devengo | 12 | 8 |
| Balance y estado de resultados | Clasificar y comprobar el balance | 41 | 17 |
| Balance y estado de resultados | Separar desempeño y dinero | 43 | 17 |
| Balance y estado de resultados | Costo, cuota y valor libro | 17 | 9 |
| Balance y estado de resultados | Ocho columnas, cierre y patrimonio | 15 | 8 |
| Balance y estado de resultados | Reconstruir saldos desde las operaciones | 17 | 3 |

Se añadieron ejemplos, preguntas de autocontrol, una hoja de ocho columnas y un cuadro de asientos. La prueba de cobertura comprueba asignación por materia para los bancos, los casos integrados, las hojas, los asientos y las situaciones de clasificación. Se verificaron en Chromium los 15 apartados en ambas ediciones. La correspondencia temática y los ejemplos no demuestran que un alumno pueda resolver todo tras una lectura. Para medirlo hay que practicar con problemas nuevos sin consultar la solución.

## Fundamentos y categorías

Se ampliaron las 15 lecturas. La comparación introductoria entre actividad empresarial, sueldo y honorarios remite al DL 824, arts. 2 N.º 1, 20, 42 y 43. La consulta directa a BCN y SII devolvió HTTP 403 y queda pendiente el cotejo del texto consolidado. Los cuatro contrastes de práctica incluyen el principal de un préstamo y no afectan los puntajes ni el banco reservado. En Chromium se probaron errores y aciertos en los cuatro escenarios en ambas ediciones a 390 píxeles de ancho.

## Ampliación de fórmulas

Se agregaron 24 fichas en los 15 apartados. Cada una aporta una pregunta de teoría, una de aplicación y una numérica, más tres variantes de despeje para la reserva. Las cifras de las tablas anteriores describen la edición previa. El banco actual suma 481 principales y 234 reservadas. Las 144 preguntas adicionales son originales y representan 24 relaciones, no 144 competencias independientes. Las fórmulas aplican a los supuestos de la lección. Se probaron la selección por nivel, el filtro exclusivo y los resultados en pantalla móvil.

## Caso Obra Mirador (versión anterior)

Caso didáctico original en millones de CLP. Se supone que la maquinaria se utiliza durante todo el año para la vivienda que se entrega al cierre. La cuota de depreciación se incluye en el costo vendido mediante un ajuste de cierre. Los pasos 7 y 8 separan ingreso y costo para practicar ambos asientos. Las cifras intermedias son provisionales. Se usa una tasa hipotética de 25%, sin créditos ni impuesto diferido.

En el caso base el banco termina en 133, el stock en 15 y el equipo neto en 50. El activo de 198 coincide con 77,5 de obligaciones y 120,5 de patrimonio. RLI 30, impuesto 7,5 y utilidad neta 20,5. Se verificó la partida doble tras cada paso en cuatro escalas y el recorrido en Chromium en la versión modular y portátil.

## Taller de Debe y Haber

El taller actual usa 56 ejercicios individuales y 16 casos de varias operaciones en pesos chilenos. Las pruebas automatizadas comprueban la partida doble y la corrección de asientos. Los ejercicios se presentan directamente en la tabla, en orden aleatorio y con prioridad para los pendientes.
