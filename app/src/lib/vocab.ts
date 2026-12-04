// Diccionario inglés-español de las palabras de la práctica (content/vocab.json) y las palabras guardadas.
import data from "../../../content/vocab.json";
import type {DrillQuestion} from "./content";
import {PASSAGES} from "./content";
import type {SavedWord} from "./store";

// p: categoría, es: significado, f: otras formas (went, gone...), b: palabra básica (no se propone como clave)
export type Entry = {p: string; es: string; f?: string[]; b?: 1};
export const VOCAB = data as Record<string, Entry>;
export const POS: Record<string, string> = {
  s: "sustantivo", v: "verbo", adj: "adjetivo", adv: "adverbio", prep: "preposición", conj: "conjunción", pron: "pronombre",
  det: "determinante", num: "número", interj: "interjección", nombre: "nombre propio", frase: "frase", error: "forma incorrecta",
};

// Cómo se muestra: el diccionario guarda todo en minúscula; "I" y los nombres propios van con mayúscula
export const show = (w: string) => VOCAB[w]?.p === "nombre" ? w.replace(/(^|[\s.-])\p{L}/gu, c => c.toUpperCase()) : w.replace(/\bi\b/g, "I");

const FORM = new Map<string, string>(); // forma -> palabra del diccionario
for (const [w, e] of Object.entries(VOCAB)) for (const x of [w, ...(e.f ?? [])]) FORM.set(x, w);
const PHRASES = Object.keys(VOCAB).filter(w => w.includes(" "));

// Abreviaturas (p.m., U.S.) y palabras con apóstrofo o guion. La "s" de "1950s" no es palabra.
export const WORD = /(?:\p{L}\.){2,}|(?<!\p{N})\p{L}+(?:['’-]\p{L}+)*/gu;
export function lookup(token: string): string | undefined {
  const t = token.toLowerCase().replace(/’/g, "'");
  return FORM.get(t) ?? FORM.get(t.replace(/'s$/, ""));
}

// Texto en inglés de la pregunta: enunciado, opciones, conversación corta y el párrafo al que se refiere.
// En las charlas largas (Part B y C) la transcripción queda fuera: sus palabras se consultan tocándolas.
export function questionText(q: DrillQuestion, all = false): string[] {
  if (q.section === "written") return [q.sentence.replace(/\{[A-D]:([^}]+)\}/g, "$1")];
  const out = [q.prompt, ...q.options.map(o => o.text)];
  if (q.section === "listening" && (all || q.lines.length <= 2)) out.unshift(...q.lines.map(l => l.text));
  if (q.section === "reading" && q.paragraph) out.unshift(PASSAGES.get(q.passage)!.paragraphs[q.paragraph - 1]);
  return out;
}

// Palabras clave: frases hechas que aparecen y palabras que no son básicas, en orden de aparición
export function keyWords(q: DrillQuestion): string[] {
  const text = questionText(q).join(" \n ");
  const low = text.toLowerCase().replace(/’/g, "'");
  const found: [number, string][] = PHRASES.map(p => [low.search(new RegExp(`\\b${p}\\b`)), p] as [number, string]).filter(([i]) => i >= 0);
  for (const m of text.matchAll(WORD)) {
    const w = lookup(m[0]), e = w && VOCAB[w];
    if (e && !e.b && e.p !== "nombre") found.push([m.index, w]);
  }
  const words = [...new Set(found.sort((a, b) => a[0] - b[0]).map(x => x[1]))];
  // una palabra que ya está dentro de una frase hecha de la lista no se repite sola
  return words.filter(w => !words.some(p => p !== w && p.includes(" ") && p.split(" ").includes(w))).slice(0, 12);
}

// La oración de un texto donde aparece la palabra: es el ejemplo que se guarda con ella
export function sentenceWith(text: string, word: string): string {
  const s = text.split(/(?<=[.!?])\s+/), w = word.toLowerCase();
  return (s.find(x => x.toLowerCase().includes(w)) ?? text).trim();
}

export function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = 0.9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

// Repaso espaciado: si la sabías, la palabra pasa a la caja siguiente y vuelve más tarde; si no, vuelve a la caja 1.
const DAYS = [0, 0, 1, 3, 7, 16];
export function reviewed(s: SavedWord, knew: boolean, now = Date.now()): SavedWord {
  const box = knew ? Math.min(s.box + 1, 5) : 1;
  return {...s, box, due: now + DAYS[box] * 864e5};
}
