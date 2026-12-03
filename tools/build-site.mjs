// Arma la carpeta _site/ que se publica en GitHub Pages: los archivos del repo que usa la página,
// sin herramientas, pruebas ni configuración. Después, `vite build` agrega la app nueva en _site/v2/.
// Uso: node tools/build-site.mjs
import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "_site");
const skip = f => /^(\.github\/|tools\/|app\/|\.gitignore$|package(-lock)?\.json$|README\.md$|tsconfig\.json$|vite(st)?\.config\.ts$)/.test(f) || /^content\/.*\.ts$/.test(f);

const files = execFileSync("git", ["ls-files"], {cwd: ROOT, encoding: "utf8"}).split("\n").filter(f => f && !skip(f));
fs.rmSync(OUT, {recursive: true, force: true});
for (const f of files) {
  fs.mkdirSync(path.join(OUT, path.dirname(f)), {recursive: true});
  fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
}
for (const need of ["index.html", "exam.html", "audio/manifest.js"])
  if (!fs.existsSync(path.join(OUT, need))) throw new Error("falta " + need);
console.log(`_site/: ${files.length} archivos`);
