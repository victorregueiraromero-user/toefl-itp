# TOEFL ITP Drill

Práctica del TOEFL ITP por sección (Listening, Structure, Written Expression, Reading), con filtro de dificultad y explicación en español de cada respuesta.

**Usar en línea:** https://victorregueiraromero-user.github.io/toefl-itp/

- 344 preguntas originales con el formato del TOEFL ITP (no son preguntas oficiales de ETS).
- El Listening usa audio pregenerado con Kokoro-82M, un modelo de voz open source (Apache 2.0). Si falta algún clip, usa la voz del navegador.
- El progreso y las preguntas marcadas se guardan en el navegador de cada persona.
- Para usarlo sin internet: descarga el repositorio y abre `index.html`.

## Modo examen

`exam.html` simula el TOEFL ITP con preguntas que no están en el drill: audio una sola vez, cronómetro por sección, sin pistas, y al final un puntaje estimado con la revisión del profesor. Tiene tres modos: 15 minutos, 45 minutos y completo (formato real: 50 + 40 + 50 preguntas), con dos versiones del examen completo. Incluye una tabla de cuánto vale cada acierto y cuántos necesitas para 450 (aproximación, no la tabla oficial de ETS).

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación (práctica) |
| `bank-core.js` | Las primeras 54 preguntas y 2 textos |
| `bank-listening.js` | Listening Part A, B y C |
| `bank-structure.js` | Structure |
| `bank-written.js` | Written Expression |
| `bank-reading.js` | Lecturas y sus preguntas |
| `bank-hard.js` | Preguntas difíciles de todas las secciones |
| `bank-easy.js` | Preguntas fáciles de gramática (Structure y Written Expression) |
| `bank-real.js` | Nivel examen: preguntas originales calibradas con el estilo del TOEFL ITP oficial (92) |
| `strategy.js` | Método general por tipo de pregunta (todas las secciones) |
| `hints-structure.js`, `hints-written.js`, `hints-reading.js` | Pista del profesor antes de responder |
| `teach-reading.js` | Explicación paso a paso del profesor (Reading) |
| `exam.html` | Modo examen |
| `exam1-*.js`, `exam2-*.js` | Exámenes 1 y 2 (140 preguntas exclusivas cada uno) |
| `teach-listening.js` | Pista y explicación paso a paso del profesor (Listening) |
| `audio/` | Clips de voz del Listening y `manifest.js` |
| `tools/gen-audio.mjs` | Genera los clips: `TTS_MODULES=<carpeta con kokoro-js> node tools/gen-audio.mjs` (macOS). Correrlo cada vez que cambie un texto del Listening |

## Contenido en JSON y pruebas

`content/` tiene todo el contenido (drill y exámenes) en JSON con un formato uniforme, pensado para la próxima versión de la app. Por ahora los archivos `.js` siguen siendo la fuente: después de cambiar una pregunta, corre `npm run export` para regenerar el JSON.

`npm test` valida el contenido con el esquema de `content/schema.ts`. Revisa que:

- cada pregunta tenga 4 opciones y una sola correcta;
- cada pregunta de Reading apunte a un texto y párrafo que existen;
- los exámenes tengan el formato real del TOEFL ITP;
- cada línea del Listening tenga su audio;
- el JSON esté al día con los `.js`.

## Publicación automática (CI/CD)

`.github/workflows/ci.yml` corre las pruebas en cada push y pull request. En push a `main`, si pasan, arma el sitio con `npm run build` (carpeta `_site/`) y lo publica en GitHub Pages. Si una prueba falla, no se publica nada y la página sigue con la última versión buena.


## Versión nueva (v2)

En `app/` está la versión nueva con Vite + React + TypeScript + Tailwind. Usa el mismo contenido (`content/`), el mismo audio y guarda el progreso en las mismas claves, así que la práctica y el historial de exámenes se comparten con la versión actual. Se publica en https://victorregueiraromero-user.github.io/toefl-itp/v2/ y convive con la versión actual hasta reemplazarla.

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (una vez) |
| `npm run dev` | Abre la app nueva en local con recarga automática |
| `npm test` | Pruebas del contenido y del motor del examen |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run build` | Arma `_site/` con el sitio actual y la app nueva en `_site/v2/` |
