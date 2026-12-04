# TOEFL ITP Drill

Práctica del TOEFL ITP por sección (Listening, Structure, Written Expression, Reading), con filtro de dificultad y explicación en español de cada respuesta.

**Usar en línea:** https://victorregueiraromero-user.github.io/toefl-itp/

- 344 preguntas originales con el formato del TOEFL ITP (no son preguntas oficiales de ETS).
- El Listening usa audio pregenerado con Kokoro-82M, un modelo de voz open source (Apache 2.0). Si falta algún clip, usa la voz del navegador.
- El progreso y las preguntas marcadas se guardan en el navegador de cada persona.
- Para usarlo en tu computador: `npm install`, `npm run build` y `npx vite preview` (abre la app armada en `_site/`).

## Palabras

En la Práctica se puede tocar cualquier palabra en inglés (enunciado, conversación, lectura u oración) para ver qué significa, escucharla y guardarla. Cada pregunta muestra además sus palabras clave y frases hechas ("I wish I could", "a piece of cake") con su traducción. La pestaña **Mis palabras** busca en el diccionario y repasa las palabras guardadas como tarjetas: las que sabías vuelven en 1, 3, 7 y 16 días; las que no, vuelven en el mismo repaso.

El diccionario está en `content/vocab.json`: cada palabra con su categoría, su significado en español y sus otras formas (`go`: goes, going; `went` aparte). Las entradas marcadas como básicas (`"b": 1`) no se proponen como palabras clave. `npm test` revisa que toda palabra en inglés de la Práctica esté en el diccionario: si agregas una pregunta con palabras nuevas, agrégalas ahí.

## Modo examen

La pestaña **Modo examen** simula el TOEFL ITP con preguntas que no están en el drill: audio una sola vez, cronómetro por sección, sin pistas, y al final un puntaje estimado con la revisión del profesor. Tiene tres modos: 15 minutos, 45 minutos y completo (formato real: 50 + 40 + 50 preguntas), con dos versiones del examen completo. Incluye una tabla de cuánto vale cada acierto y cuántos necesitas para 450 (aproximación, no la tabla oficial de ETS).

## Archivos

| Archivo | Contenido |
|---|---|
| `app/` | La aplicación (ver abajo) |
| `index.html` | Versión anterior de la práctica. Ya no se publica, pero `tools/export-content.mjs` y `tools/gen-audio.mjs` leen de aquí qué bancos existen |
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
| `exam.html` | Versión anterior del modo examen. Mismo caso que `index.html` |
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
- el JSON esté al día con los `.js`;
- cada palabra en inglés de la Práctica tenga significado en `content/vocab.json`.

## Publicación automática (CI/CD)

`.github/workflows/ci.yml` corre las pruebas en cada push y pull request. En push a `main`, si pasan, arma el sitio con `npm run build` (carpeta `_site/`) y lo publica en GitHub Pages. Si una prueba falla, no se publica nada y la página sigue con la última versión buena.


## La app (`app/`)

La app está hecha con Vite + React + TypeScript + Tailwind, usa el contenido de `content/` y el audio de `audio/`, y es lo único que se publica, en la raíz del sitio. Guarda el progreso en las mismas claves que la versión anterior, así que nadie pierde su práctica ni su historial de exámenes. Los enlaces viejos siguen funcionando: `exam.html` lleva al Modo examen y `/v2/` a la app.

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (una vez) |
| `npm run dev` | Abre la app nueva en local con recarga automática |
| `npm test` | Pruebas del contenido y del motor del examen |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run build` | Arma `_site/` (lo que se publica): la app, los clips de audio y las redirecciones de `exam.html` y `/v2/` |
