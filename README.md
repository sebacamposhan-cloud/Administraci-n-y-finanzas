# Obra — Administración y Finanzas

Entrenamiento personal de Construcción Civil, sin afiliación oficial. Aplicación estática en español, sin solicitudes a servicios externos ni credenciales. Abrir con un servidor HTTP de la raíz (`python3 -m http.server 8000`). GitHub Pages sirve la raíz de main. No requiere compilación.

Con Node 22 o superior ejecutar `npm test`. La lógica está separada en banco y generadores (bank, concepts, transfer, material), partida doble (ledger), evaluación (engine) e interfaz (app). IDs persistentes por orden de creación. Para ampliar el banco agregar al final y conservar los identificadores. No publicar los documentos de estudio ni archivos de respaldo.

El avance se conserva en IndexedDB en el navegador. Conviene usar una pestaña y exportar el progreso antes de borrar datos o cambiar de dispositivo. El simulacro y los bloqueos son de autoestudio. El código cliente y sus soluciones son inspeccionables. La hora del dispositivo controla el vencimiento y al reabrir se corrige automáticamente un intento vencido.

Ver [auditoría](AUDITORIA.md) para procedencia, supuestos y limitaciones.

## Archivo único

Descarga Obra.html mediante el botón de descarga de GitHub y ábrelo en un navegador moderno. Para regenerarlo a partir de los módulos ejecuta `node portable.mjs`. Los navegadores pueden restringir la persistencia en archivos locales. Exporta el respaldo con frecuencia.

## Obra Mirador

La portada abre Test, Lecciones y 3D. El laboratorio usa Three.js 0.160.1 alojado en vendor con su licencia MIT. La maqueta se construye con geometría local en model.js. Arrastra para girar, selecciona los puntos numerados o usa los botones con el teclado. Si no hay WebGL, las estaciones y las operaciones contables siguen disponibles en los controles de texto.

En Explorar puedes retroceder y avanzar por el diario. El control de depreciación de la excavadora es un ejemplo independiente. La práctica guiada exige elegir las cuentas de cada columna e introducir los importes en millones de pesos. El desafío evalúa once operaciones y seis cifras de cierre. Cada nuevo intento cambia la escala monetaria, manteniendo la misma estructura. El progreso de ambos modos se guarda al confirmar una operación y se incluye en el respaldo. No cuenta para los niveles de Test.

## Publicación sin mezcla de versiones

Edita template.html y los módulos fuente. Ejecuta `node portable.mjs` antes de subir cambios para generar index.html y Obra.html en conjunto. Ambos contienen estilos, JavaScript y Three.js de la misma revisión. Usa #inicio, #test, #lecciones o #3d para acceder directamente a cada pantalla. Los intentos en curso tienen prioridad.
