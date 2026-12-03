// App nueva (v2): React + TypeScript en app/. Se compila a _site/v2/ junto al sitio actual.
import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const repo = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: "app",
  base: "./", // rutas relativas: funciona en /toefl-itp/v2/ y en local
  plugins: [
    react(),
    tailwindcss(),
    // en desarrollo sirve los clips de audio/ (en producción están en ../audio/, junto al sitio actual)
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
  build: {outDir: path.join(repo, "_site/v2"), emptyOutDir: true, chunkSizeWarningLimit: 800},
});
