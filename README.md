# Nanay Vivo — PAMA Río Nanay (SOS Río Nanay)

Plataforma web ciudadana y observatorio ambiental sobre la contaminación por mercurio en el río Nanay (Iquitos, Loreto, Perú), integrada al **Programa de Adecuación y Manejo Ambiental (PAMA)**.

## Funcionalidades principales

- **Mapa Satelital de Riesgo por Mercurio (Leaflet.js)**: Trazado exacto del cauce del río Nanay (OpenStreetMap), capas intercambiables (Satélite Esri, Estándar OSM, Topográfico), telemetría GPS en vivo, embarcaciones animadas, zonas de riesgo (`mg/kg`) e incidencias reportadas sobre el río.
- **Módulo PAMA**: Ejes estratégicos de prevención, monitoreo, mitigación sanitaria y participación ciudadana vinculados a cada módulo de la plataforma.
- **Niveles de mercurio y Contaminantes**: Escala de referencia, indicadores por zona y comentarios editables/eliminables.
- **Mitos y verdades**: Tarjetas conectadas y juego interactivo para relacionar mitos con verdades científicas.
- **Dinámicas educativas y experiencias**: Trivia, Verdadero o falso (con corrección interactiva), Compromiso verde y relatos comunitarios.
- **Encuesta ciudadana**: Diagnóstico participativo con resultados acumulados visibles tras completar el cuestionario.
- **Denuncia anónima**: Reporte confidencial sin registro de nombre ni IP, con evidencia opcional y visualización directa en el mapa.
- **Roles y Panel Administrador**: Perfil de Visitante (edición de nombre, comunidad y foto de perfil) y Panel Admin para editar contenidos/PAMA, moderar denuncias y gestionar usuarios en riesgo.

## Ejecución local

```bash
npm install
npm run dev
```

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo con Vite + Vite DevTools
- `npm run build` — Genera la compilación de producción en `dist/`
- `npm run lint` — Ejecuta `oxlint` sobre los archivos fuente
