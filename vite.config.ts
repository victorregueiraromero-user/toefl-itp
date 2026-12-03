// App (React + TypeScript en app/). Se compila a _site/, que se publica en GitHub Pages; después tools/build-site.mjs agrega el audio.
import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const repo = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: "app",
  base: "./", // rutas relativas: funciona en /toefl-itp/ y en local
  plugins: [
    react(),
    tailwindcss(),
    // en desarrollo sirve los clips de audio/ (en producción tools/build-site.mjs los copia a _site/audio/)
    {name: "audio-dev", configureServer(s) {
      s.middlewares.use("/audio", (req, res, next) => {
        const f = path.join(repo, "audio", path.basename((req.url || "").split("?")[0]));
        if (!fs.existsSync(f)) return next();
        res.setHeader("Content-Type", "audio/mp4");
        fs.createReadStream(f).pipe(res);
      });
    }},
  ],
  // el banco del drill (~450 KB de JSON) va dentro del bundle principal
  build: {outDir: path.join(repo, "_site"), emptyOutDir: true, chunkSizeWarningLimit: 800},
});
