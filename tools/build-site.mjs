// Completa _site/ después de `vite build`: copia los clips de audio y deja redirecciones
// para los enlaces de la versión anterior (exam.html y /v2/), que ya no se publica.
// Uso: node tools/build-site.mjs (lo corre `npm run build`)
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "_site");
if (!fs.existsSync(path.join(OUT, "index.html"))) throw new Error("falta _site/index.html: corre antes `vite build`");

const clips = fs.readdirSync(path.join(ROOT, "audio")).filter(f => f.endsWith(".m4a"));
fs.mkdirSync(path.join(OUT, "audio"), {recursive: true});
for (const f of clips) fs.copyFileSync(path.join(ROOT, "audio", f), path.join(OUT, "audio", f));

const redirect = (file, to) => {
  fs.mkdirSync(path.dirname(path.join(OUT, file)), {recursive: true});
  fs.writeFileSync(path.join(OUT, file), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>TOEFL ITP</title>
<meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head>
<body><p>La app se mudó. <a href="${to}">Abrir la app</a></p></body></html>
`);
};
redirect("exam.html", "./#/examen");
redirect("v2/index.html", "../");
console.log(`_site/: app + ${clips.length} clips de audio + redirecciones`);
