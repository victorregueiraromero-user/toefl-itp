// Genera el audio del Listening con Kokoro-82M (open source, Apache 2.0) y escribe audio/manifest.js.
// Uso: TTS_MODULES=/ruta/con/node_modules/kokoro-js node tools/gen-audio.mjs
// Requiere macOS (usa afconvert para pasar a AAC .m4a). Salta los clips que ya existen y borra los huérfanos.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import os from "node:os";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "audio");
const VOICES = {W: "af_heart", M: "am_michael", P: "am_fenrir", N: "af_bella"};

// mismo hash que usan exam.html e index.html
const ah = s => {let a = 0x811c9dc5, b = 0x9e3779b9; for (const c of s) {const k = c.codePointAt(0); a = Math.imul(a ^ k, 16777619); b = Math.imul(b ^ k, 0x5bd1e995); b ^= b >>> 15} return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0")};

// --- reunir textos ---
const ctx = {console}; ctx.window = ctx; vm.createContext(ctx);
const run = f => {try {vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, {filename: f})} catch (e) {console.warn("aviso:", f, e.message)}};
const html = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const srcs = h => [...h.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(f => !f.startsWith("audio/"));

const clips = new Map(); // hash -> [voz, texto]
const add = (s, t) => {const v = VOICES[s] || VOICES.N; clips.set(ah(v + "|" + t), [v, t])};
// el narrador de exam.html dice "Question N. <pregunta>": se separa en dos clips
const addN = t => {const m = t.match(/^(Question \d+\.) (.+)$/); if (m) {add("N", m[1]); add("N", m[2])} else add("N", t)};

// drill (index.html): bancos externos + banco interno del script principal
const ih = html("index.html");
srcs(ih).forEach(run);
const body = ih.slice(ih.indexOf("<script>\n{") + 10);
vm.runInContext(body.slice(0, body.indexOf("Q.push(...(window.BANK_Q||[]));")) + "Q.push(...(window.BANK_Q||[]));window.__Q=Q;", ctx);
ctx.__Q.filter(q => q.lines).forEach(q => {q.lines.forEach(([s, t]) => add(s, t)); add("N", q.q)});

// examen (exam.html)
const eh = html("exam.html");
srcs(eh).forEach(run);
[...eh.matchAll(/narr\((?:it\.part==="B"\?)?"([^"]+)"(?::"([^"]+)")?\)/g)].forEach(m => {addN(m[1]); if (m[2]) addN(m[2])});
for (let i = 1; i <= 50; i++) add("N", `Question ${i}.`);
Object.values(ctx.EXAM_DATA || {}).forEach(e => {
  e.L.A.forEach(x => {x.lines.forEach(([s, t]) => add(s, t)); add("N", x.q)});
  [...e.L.B, ...e.L.C].forEach(g => {add("N", g.intro); g.lines.forEach(([s, t]) => add(s, t)); g.qs.forEach(x => add("N", x.q))});
});

// --- generar ---
fs.mkdirSync(OUT, {recursive: true});
const todo = [...clips].filter(([h]) => !fs.existsSync(path.join(OUT, h + ".m4a")));
console.log(`clips: ${clips.size}, por generar: ${todo.length}`);
if (todo.length) {
  const req = createRequire(path.join(process.env.TTS_MODULES || ROOT, "x.js"));
  const {KokoroTTS} = await import(req.resolve("kokoro-js"));
  const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {dtype: "fp32", device: "cpu"});
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kokoro-"));
  const gap = new Float32Array(24000 * 0.3);
  let n = 0;
  for (const [h, [v, t]] of todo) {
    // Kokoro corta textos largos: se genera oración por oración y se une con pausas cortas
    const parts = t.split(/(?<!\b(?:Mr|Mrs|Ms|Dr|St|Jr|vs|U\.S|A\.D|B\.C|a\.m|p\.m))(?<=[.!?]["')\]]?)\s+/).filter(Boolean);
    const bufs = [];
    for (const p of parts) {const a = await tts.generate(p, {voice: v}); bufs.push(a.audio, gap)}
    bufs.pop();
    const all = new Float32Array(bufs.reduce((s, b) => s + b.length, 0)); let o = 0;
    for (const b of bufs) {all.set(b, o); o += b.length}
    const wav = path.join(tmp, h + ".wav");
    fs.writeFileSync(wav, toWav(all, 24000));
    execFileSync("afconvert", ["-f", "m4af", "-d", "aac", "-b", "48000", "-c", "1", wav, path.join(OUT, h + ".m4a")]);
    fs.unlinkSync(wav);
    if (++n % 25 === 0) console.log(`${n}/${todo.length}`);
  }
  fs.rmSync(tmp, {recursive: true, force: true});
}

// --- huérfanos y manifest ---
let del = 0;
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".m4a") && !clips.has(f.slice(0, -4))) {fs.unlinkSync(path.join(OUT, f)); del++}
fs.writeFileSync(path.join(OUT, "manifest.js"),
  "// Generado por tools/gen-audio.mjs. No editar a mano.\n" +
  `window.AUDIO={v:${JSON.stringify(VOICES)},h:new Set(${JSON.stringify([...clips.keys()].sort())})};\n`);
console.log(`listo. borrados: ${del}`);

function toWav(f, sr) {
  const b = Buffer.alloc(44 + f.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + f.length * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24);
  b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(f.length * 2, 40);
  for (let i = 0; i < f.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, f[i])) * 32767), 44 + i * 2);
  return b;
}
