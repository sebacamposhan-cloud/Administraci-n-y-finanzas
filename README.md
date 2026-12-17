# Obra — Administración y Finanzas

Entrenamiento personal de Construcción Civil, sin afiliación oficial. Aplicación estática en español, sin solicitudes a servicios externos ni credenciales. Abrir con un servidor HTTP de la raíz (`python3 -m http.server 8000`). GitHub Pages sirve la raíz de main. No requiere compilación.

Con Node 22 o superior ejecutar `npm test`. La lógica está separada en banco y generadores (bank, concepts, transfer, material), partida doble (ledger), evaluación (engine) e interfaz (app). IDs persistentes por orden de creación. Para ampliar el banco agregar al final y conservar los identificadores. No publicar los documentos de estudio ni archivos de respaldo.

El avance se conserva en IndexedDB en el navegador. Conviene usar una pestaña y exportar el progreso antes de borrar datos o cambiar de dispositivo. El simulacro y los bloqueos son de autoestudio. El código cliente y sus soluciones son inspeccionables. La hora del dispositivo controla el vencimiento y al reabrir se corrige automáticamente un intento vencido.

Ver la [auditoría de aprendizaje y funcionamiento](AUDITORIA_APRENDIZAJE.md) y la [revisión de fuentes y supuestos](AUDITORIA.md).

## Archivo único

Descarga Obra.html mediante el botón de descarga de GitHub y ábrelo en un navegador moderno. Para regenerarlo a partir de los módulos ejecuta `node portable.mjs`. Los navegadores pueden restringir la persistencia en archivos locales. Exporta el respaldo con frecuencia.

## Asientos contables

La app intercala 56 ejercicios individuales y 16 casos de 3, 4 o 5 asientos, primero los pendientes. Cada tabla se corrige por separado. El caso se completa al acertar todas las tablas. Elige la cuenta y su clasificación e ingresa el monto en pesos al Debe o al Haber. Usa Siguiente para pasar de ejercicio. Los borradores se conservan mientras sigas en el taller.

## Publicación sin mezcla de versiones

Edita template.html y los módulos fuente. Ejecuta `node portable.mjs` antes de subir cambios para generar index.html y Obra.html en conjunto. Ambos contienen estilos, JavaScript de la misma revisión. Usa #inicio, #test, #lecciones o #asientos para acceder directamente a cada pantalla. Los intentos en curso tienen prioridad.

## Rutas por materia

Cada materia avanza por separado en tres niveles de teoría, tres de aplicación y tres de ejercicios. Cada nivel tiene diez preguntas sin límite de tiempo. Se aprueba con nueve aciertos. Los 27 niveles abren Dominio integral y Simulacro final. Las prácticas libres y las evaluaciones anteriores conservan sus resultados sin acreditar niveles de las rutas.

Los índices de etapa y los identificadores de las preguntas en paths.js se utilizan para reconstruir el progreso al importar un respaldo.

## Lecciones breves

Cada materia incluye 12 lecturas con definición, diferencias, ejemplo resuelto y práctica. Las fórmulas se explican dentro de la definición. El índice permite cambiar de tema y «Marcar leído» guarda el avance. Las 15 lecturas anteriores y sus marcas se mantienen como consulta ampliada. Los enlaces de repaso usan short-lessons.js.

## Diccionario y decisiones

El diccionario de lecciones, correcciones y asientos sugiere términos del contenido actual. Escribir una consulta permite buscar en todas las definiciones, incluso por sigla o sin tildes. En móvil y en asientos se abre a pedido.

Cada lección presenta un criterio en Diferencias y un caso en Practica tú. Los casos de decisions.js también están disponibles en Aplicación. Cada opción incorrecta tiene una explicación propia. Conserva el orden de los casos al ampliar el banco para mantener los identificadores del historial.
