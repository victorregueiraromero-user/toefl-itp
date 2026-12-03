// Exporta el contenido de los archivos JS actuales (bank-*.js, exam*-*.js, hints, teach) a JSON
// normalizado en content/. Mientras la app actual siga usando los JS, ellos son la fuente y este
// script regenera el JSON. Uso: node tools/export-content.mjs [--check]
// --check no escribe nada: termina con error si el JSON no coincide con los JS (lo usa la prueba).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "content");
const check = process.argv.includes("--check");

const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const scripts = f => [...fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m => m[1]).filter(s => !s.startsWith("audio/"));
for (const f of [...scripts("index.html"), ...scripts("exam.html")])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, {filename: f});

const SECTION = {L: "listening", S: "structure", W: "written", R: "reading"};
const LEVEL = {"Fácil": "easy", "Media": "normal", "Difícil": "hard", "Real": "exam"};
const lines = ls => ls.map(([speaker, text]) => ({speaker, text}));
const opt = o => o.map(([text, note]) => ({text, note}));

const drill = ctx.BANK_Q.map(q => {
  const x = {id: q.id, section: SECTION[q.sec], level: LEVEL[q.diff], part: q.part, topic: q.topic};
  if (q.sec === "W") Object.assign(x, {sentence: q.q, answer: q.a, fix: q.fix, notes: q.n});
  else {
    if (q.lines) x.lines = lines(q.lines);
    if (q.ctx) x.passage = q.ctx;
    if (q.hl) x.paragraph = q.hl;
    Object.assign(x, {prompt: q.q, options: opt(q.o), answer: q.a});
  }
  Object.assign(x, {why: q.why, trap: q.trap, hint: ctx.HINT[q.id]});
  if (ctx.TEACH[q.id]) x.teach = ctx.TEACH[q.id];
  return x;
});
const passages = Object.entries(ctx.BANK_P).map(([id, p]) => ({id, title: p.t, paragraphs: p.p}));

// en los datos del examen la correcta es siempre o[0]; se guarda answer explícito
const mc = q => ({prompt: q.q, options: q.o, answer: 0, why: q.why});
const exam = (id, e) => ({
  id, title: e.title,
  listening: {
    partA: e.L.A.map(q => ({lines: lines(q.lines), ...mc(q)})),
    partB: e.L.B.map(g => ({intro: g.intro, lines: lines(g.lines), questions: g.qs.map(mc)})),
    partC: e.L.C.map(g => ({intro: g.intro, lines: lines(g.lines), questions: g.qs.map(mc)})),
  },
  structure: e.S.map(mc),
  written: e.W.map(q => ({sentence: q.q, answer: q.a, fix: q.fix, why: q.why})),
  reading: e.R.map(p => ({title: p.t, paragraphs: p.p,
    questions: p.qs.map(q => ({...mc(q), ...(q.hl ? {paragraph: q.hl} : {})}))})),
});

const files = {
  "drill/listening.json": drill.filter(q => q.section === "listening"),
  "drill/structure.json": drill.filter(q => q.section === "structure"),
  "drill/written.json": drill.filter(q => q.section === "written"),
  "drill/reading.json": drill.filter(q => q.section === "reading"),
  "drill/passages.json": passages,
  ...Object.fromEntries(Object.entries(ctx.EXAM_DATA).map(([id, e]) => [`exams/${id.toLowerCase()}.json`, exam(id, e)])),
};

let stale = [];
for (const [rel, data] of Object.entries(files)) {
  const file = path.join(OUT, rel), text = JSON.stringify(data, null, 2) + "\n";
  if (check) { if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) stale.push(rel); continue }
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, text);
}
if (check && stale.length) { console.error("content/ desactualizado, corre node tools/export-content.mjs:", stale.join(", ")); process.exit(1) }
console.log(check ? "content/ al día" : `escrito: ${Object.keys(files).length} archivos, ${drill.length} preguntas del drill, ${passages.length} textos`);
