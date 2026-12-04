import {describe, it, expect, vi} from "vitest";
vi.hoisted(() => { (globalThis as {window?: unknown}).window = globalThis }); // content.ts carga strategy.js, que escribe en window
import {QUESTIONS, PASSAGES} from "./content";
import {VOCAB, POS, WORD, lookup, questionText, keyWords} from "./vocab";

describe("diccionario", () => {
  it("cada palabra en inglés de la práctica tiene significado", () => {
    const texts = [...QUESTIONS.flatMap(q => questionText(q, true)), ...[...PASSAGES.values()].flatMap(p => [p.title, ...p.paragraphs])];
    const missing = new Set(texts.flatMap(t => [...t.matchAll(WORD)].map(m => m[0])).filter(w => !lookup(w)));
    expect([...missing]).toEqual([]);
  });
  it("cada entrada tiene una categoría conocida y un significado", () => {
    for (const [w, e] of Object.entries(VOCAB)) expect(POS[e.p] && e.es.trim(), w).toBeTruthy();
  });
  it("las frases hechas aparecen en alguna pregunta", () => {
    const all = QUESTIONS.flatMap(q => questionText(q, true)).join(" ").toLowerCase().replace(/’/g, "'");
    for (const p of Object.keys(VOCAB).filter(w => w.includes(" "))) expect(all.includes(p), p).toBe(true);
  });
  it("las palabras clave de una pregunta incluyen la frase hecha", () => {
    expect(keyWords(QUESTIONS.find(q => q.id === "L1")!)).toContain("i wish i could");
  });
});
