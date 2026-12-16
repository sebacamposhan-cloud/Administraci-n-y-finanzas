# Obra — Administración y Finanzas

Entrenamiento personal de Construcción Civil, sin afiliación oficial. Aplicación estática en español, sin solicitudes a servicios externos ni credenciales. Abrir con un servidor HTTP de la raíz (`python3 -m http.server 8000`). GitHub Pages sirve la raíz de main. No requiere compilación.

Con Node 22 o superior ejecutar `npm test`. La lógica está separada en banco y generadores (bank, concepts, transfer, material), partida doble (ledger), evaluación (engine) e interfaz (app). IDs persistentes por orden de creación. Para ampliar el banco agregar al final y conservar los identificadores. No publicar los documentos de estudio ni archivos de respaldo.

El avance se conserva en IndexedDB en el navegador. Conviene usar una pestaña y exportar el progreso antes de borrar datos o cambiar de dispositivo. El simulacro y los bloqueos son de autoestudio. El código cliente y sus soluciones son inspeccionables. La hora del dispositivo controla el vencimiento y al reabrir se corrige automáticamente un intento vencido.

Ver [auditoría](AUDITORIA.md) para procedencia, supuestos y limitaciones.

## Archivo único

Descarga Obra.html mediante el botón de descarga de GitHub y ábrelo en un navegador moderno. Para regenerarlo a partir de los módulos ejecuta `node portable.mjs`. Los navegadores pueden restringir la persistencia en archivos locales. Exporta el respaldo con frecuencia.
