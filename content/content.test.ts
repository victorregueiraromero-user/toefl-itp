// Pruebas del contenido: formato, coherencia, audio y sincronía con los archivos JS actuales.
import {describe, it, expect} from "vitest";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {execFileSync} from "node:child_process";
import {DrillQuestion, Passage, Exam} from "./schema";

const ROOT = path.resolve(__dirname, "..");
const read = (f: string) => JSON.parse(fs.readFileSync(path.join(__dirname, f), "utf8"));
const drill: DrillQuestion[] = ["listening", "structure", "written", "reading"].flatMap(s => read(`drill/${s}.json`));
const passages: Passage[] = read("drill/passages.json");
const exams: Exam[] = fs.readdirSync(path.join(__dirname, "exams")).sort().map(f => read(`exams/${f}`));
const segs = (s: string) => [...s.matchAll(/\{[A-D]:([^}]+)\}/g)].map(m => m[1]);

describe("formato", () => {
  it("cada pregunta del drill cumple el esquema", () => {
    for (const q of drill) expect(DrillQuestion.safeParse(q).error?.issues, q.id).toBeUndefined();
  });
  it("cada texto cumple el esquema", () => {
    for (const p of passages) expect(Passage.safeParse(p).error?.issues, p.id).toBeUndefined();
  });
  it("cada examen cumple el esquema", () => {
    for (const e of exams) expect(Exam.safeParse(e).error?.issues, e.id).toBeUndefined();
  });
});

describe("drill", () => {
  it("los ids no se repiten", () => {
    const ids = drill.map(q => q.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });
  it("solo la opción correcta tiene la nota vacía", () => {
    for (const q of drill) {
      const notes = q.section === "written" ? q.notes : q.options.map(o => o.note);
      expect(notes.map((n, i) => (n === "") === (i === q.answer)).every(Boolean), q.id).toBe(true);
    }
  });
  // en Written Expression dos segmentos pueden repetir palabra ("the"): son posiciones distintas
  it("no hay opciones de respuesta repetidas", () => {
    for (const q of drill) if (q.section !== "written") expect(new Set(q.options.map(x => x.text)).size, q.id).toBe(4);
  });
  it("Written Expression: cada segmento tiene texto", () => {
    for (const q of drill) if (q.section === "written") expect(segs(q.sentence).every(s => s.trim()), q.id).toBe(true);
  });
  it("cada pregunta de Reading apunta a un texto y párrafo que existen", () => {
    const byId = new Map(passages.map(p => [p.id, p]));
    for (const q of drill) if (q.section === "reading") {
      const p = byId.get(q.passage);
      expect(p, q.id).toBeDefined();
      if (q.paragraph) expect(q.paragraph, q.id).toBeLessThanOrEqual(p!.paragraphs.length);
    }
  });
  it("hay preguntas de cada sección en cada nivel", () => {
    for (const s of ["listening", "structure", "written", "reading"])
      for (const l of ["easy", "normal", "hard", "exam"])
        expect(drill.filter(q => q.section === s && q.level === l).length, `${s}/${l}`).toBeGreaterThan(0);
  });
});

describe("exámenes", () => {
  it("tienen el formato real del TOEFL ITP: 50 + 40 + 50", () => {
    for (const e of exams) {
      const L = e.listening;
      expect([L.partA.length, L.partB.length, L.partC.length], e.id).toEqual([30, 2, 3]);
      expect([e.structure.length, e.written.length], e.id).toEqual([15, 25]);
      expect(e.reading.length, e.id).toBe(5);
    }
  });
  it("las preguntas de Reading apuntan a un párrafo que existe", () => {
    for (const e of exams) for (const p of e.reading) for (const q of p.questions)
      if (q.paragraph) expect(q.paragraph, `${e.id} ${p.title}`).toBeLessThanOrEqual(p.paragraphs.length);
  });
  it("en Written Expression el error no se concentra en una letra", () => {
    for (const e of exams) {
      const n = [0, 0, 0, 0]; e.written.forEach(q => n[q.answer]++);
      expect(Math.max(...n), e.id).toBeLessThanOrEqual(Math.ceil(e.written.length * 0.4));
    }
  });
});

describe("audio", () => {
  it("cada línea que se escucha tiene su clip", () => {
    const ctx: any = {}; ctx.window = ctx; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, "audio/manifest.js"), "utf8"), ctx);
    const A = ctx.AUDIO;
    // mismo hash que tools/gen-audio.mjs, exam.html e index.html
    const ah = (s: string) => {let a = 0x811c9dc5, b = 0x9e3779b9; for (const c of s) {const k = c.codePointAt(0)!; a = Math.imul(a ^ k, 16777619); b = Math.imul(b ^ k, 0x5bd1e995); b ^= b >>> 15} return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0")};
    const missing: string[] = [];
    const need = (speaker: string, text: string) => {
      const h = ah((A.v[speaker] || A.v.N) + "|" + text);
      if (!A.h.has(h) || !fs.existsSync(path.join(ROOT, "audio", h + ".m4a"))) missing.push(`${speaker}: ${text.slice(0, 50)}`);
    };
    for (const q of drill) if (q.section === "listening") { q.lines.forEach(l => need(l.speaker, l.text)); need("N", q.prompt) }
    for (const e of exams) {
      e.listening.partA.forEach(q => { q.lines.forEach(l => need(l.speaker, l.text)); need("N", q.prompt) });
      [...e.listening.partB, ...e.listening.partC].forEach(g => {
        need("N", g.intro); g.lines.forEach(l => need(l.speaker, l.text)); g.questions.forEach(q => need("N", q.prompt));
      });
    }
    expect(missing, "corre tools/gen-audio.mjs").toEqual([]);
  });
});

describe("sincronía", () => {
  it("content/ coincide con los archivos JS que usa la app actual", () => {
    expect(() => execFileSync("node", [path.join(ROOT, "tools/export-content.mjs"), "--check"], {stdio: "pipe"})).not.toThrow();
  });
});
