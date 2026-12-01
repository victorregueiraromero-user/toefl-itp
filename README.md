# TOEFL ITP Drill

Práctica del TOEFL ITP por sección (Listening, Structure, Written Expression, Reading), con filtro de dificultad y explicación en español de cada respuesta.

**Usar en línea:** https://victorregueiraromero-user.github.io/toefl-itp/

- 344 preguntas originales con el formato del TOEFL ITP (no son preguntas oficiales de ETS).
- El Listening usa la voz en inglés del navegador (mejor en Chrome o Safari).
- El progreso y las preguntas marcadas se guardan en el navegador de cada persona.
- Para usarlo sin internet: descarga el repositorio y abre `index.html`.

## Modo examen

`exam.html` simula el TOEFL ITP con preguntas que no están en el drill: audio una sola vez, cronómetro por sección, sin pistas, y al final un puntaje estimado con la revisión del profesor. Tiene tres modos: 15 minutos, 45 minutos y completo (formato real: 50 + 40 + 50 preguntas).

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación y las primeras 54 preguntas |
| `bank-listening.js` | Listening Part A, B y C |
| `bank-structure.js` | Structure |
| `bank-written.js` | Written Expression |
| `bank-reading.js` | Lecturas y sus preguntas |
| `bank-hard.js` | Preguntas difíciles de todas las secciones |
| `bank-easy.js` | Preguntas fáciles de gramática (Structure y Written Expression) |
| `strategy.js` | Método general por tipo de pregunta (todas las secciones) |
| `hints-structure.js`, `hints-written.js`, `hints-reading.js` | Pista del profesor antes de responder |
| `teach-reading.js` | Explicación paso a paso del profesor (Reading) |
| `exam.html` | Modo examen |
| `exam1-listening.js`, `exam1-grammar.js`, `exam1-reading.js` | Examen 1 (140 preguntas exclusivas del modo examen) |
| `teach-listening.js` | Pista y explicación paso a paso del profesor (Listening) |
