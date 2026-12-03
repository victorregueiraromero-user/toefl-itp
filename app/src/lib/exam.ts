// Motor del modo examen: arma la sesión según el modo y calcula el puntaje.
// Mismas semillas que exam.html, así cada pregunta conserva el orden de sus opciones.
import type {Exam} from "../../../content/schema";
import type {Line} from "./audio";

export type ModeKey = "m15" | "m45" | "full";
type Mode = {name: string; time: string; tag: string; L: {A: number; B: number; C: number}; S: number; W: number; swMin: number; R: {n: number; per: number}; rMin: number};
export const MODES: Record<ModeKey, Mode> = {
  m15: {name: "Rápido", time: "15 min", tag: "Práctica diaria", L: {A: 8, B: 0, C: 0}, S: 3, W: 5, swMin: 5, R: {n: 1, per: 7}, rMin: 7},
  m45: {name: "Medio", time: "45 min", tag: "Media sesión", L: {A: 12, B: 1, C: 1}, S: 6, W: 10, swMin: 10, R: {n: 2, per: 10}, rMin: 22},
  full: {name: "Completo", time: "~2 horas", tag: "Simulacro real", L: {A: 30, B: 2, C: 3}, S: 15, W: 25, swMin: 25, R: {n: 5, per: 10}, rMin: 55},
};

const hash = (s: string) => {let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0};
const rng = (seed: number) => () => {seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296};
export const shuffle = <T,>(a: T[], r = Math.random) => {a = a.slice(); for (let i = a.length - 1; i > 0; i--) {const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]} return a};
const sample = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);
// letra correcta repartida por igual entre A-D dentro de cada sección
const balanced = (n: number, seed: string) => shuffle(Array.from({length: n}, (_, i) => i % 4), rng(hash(seed)));

type Src = {prompt: string; options: string[]; answer: number; why: string; paragraph?: number};
export type Choice = Src & {key: string; ans: number};
function prep<T extends Src>(item: T, key: string, pos: number): T & {key: string; ans: number} {
  const perm = shuffle([0, 1, 2, 3].filter(i => i !== item.answer), rng(hash(key)));
  perm.splice(pos, 0, item.answer);
  return {...item, key, options: perm.map(i => item.options[i]), ans: pos};
}

export type ListenQ = Choice & {lines: Line[]};
export type Group = {intro: string; lines: Line[]; qs: Choice[]};
export type LBlock = {kind: "A"; item: ListenQ; nums: number[]} | {kind: "G"; part: "B" | "C"; g: Group; nums: number[]};
export type SWQ = (Choice & {sec: "S"}) | {sec: "W"; key: string; sentence: string; answer: number; ans: number; fix: string; why: string};
export type Passage = {title: string; paragraphs: string[]};
export type RQ = Choice & {ps: Passage};
export type Session = {mk: ModeKey; ex: string | null; L: LBlock[]; Lqs: (Choice & {lines: Line[]})[]; SW: SWQ[]; R: RQ[]};

function pool(exams: Exam[]) {
  const P = {A: [] as ListenQ[], B: [] as Group[], C: [] as Group[], S: [] as Choice[], W: [] as Extract<SWQ, {sec: "W"}>[], R: [] as (Passage & {qs: Choice[]})[]};
  for (const e of exams) {
    const id = e.id, L = e.listening;
    const nL = L.partA.length + [...L.partB, ...L.partC].reduce((a, g) => a + g.questions.length, 0);
    const nR = e.reading.reduce((a, p) => a + p.questions.length, 0);
    const bL = balanced(nL, id + "L"), bS = balanced(e.structure.length, id + "S"), bR = balanced(nR, id + "R");
    let iL = 0, iR = 0;
    L.partA.forEach((x, i) => P.A.push(prep(x, id + "A" + i, bL[iL++])));
    L.partB.forEach((g, i) => P.B.push({intro: g.intro, lines: g.lines, qs: g.questions.map((x, j) => prep(x, id + "B" + i + "-" + j, bL[iL++]))}));
    L.partC.forEach((g, i) => P.C.push({intro: g.intro, lines: g.lines, qs: g.questions.map((x, j) => prep(x, id + "C" + i + "-" + j, bL[iL++]))}));
    e.structure.forEach((x, i) => P.S.push(prep(x, id + "S" + i, bS[i])));
    e.written.forEach((x, i) => P.W.push({...x, sec: "W", key: id + "W" + i, ans: x.answer}));
    e.reading.forEach((p, i) => P.R.push({title: p.title, paragraphs: p.paragraphs, qs: p.questions.map((x, j) => prep(x, id + "R" + i + "-" + j, bR[iR++]))}));
  }
  return P;
}

// full: un examen completo en orden; m15/m45: preguntas al azar de todos los exámenes
export function build(mk: ModeKey, exams: Exam[], ex?: string): Session {
  const m = MODES[mk], full = mk === "full", P = pool(full ? exams.filter(e => e.id === ex) : exams);
  const pick = <T,>(a: T[], n: number) => full ? a.slice(0, n) : sample(a, n);
  const A = pick(P.A, m.L.A), B = pick(P.B, m.L.B), C = pick(P.C, m.L.C);
  const L: LBlock[] = [], Lqs: Session["Lqs"] = [];
  let n = 0;
  A.forEach(item => { L.push({kind: "A", item, nums: [++n]}); Lqs.push(item) });
  for (const [part, gs] of [["B", B], ["C", C]] as const)
    gs.forEach(g => { L.push({kind: "G", part, g, nums: g.qs.map(() => ++n)}); g.qs.forEach(q => Lqs.push({...q, lines: g.lines})) });
  const SW: SWQ[] = [...pick(P.S, m.S).map(q => ({...q, sec: "S" as const})), ...pick(P.W, m.W)];
  const R: RQ[] = [];
  pick(P.R, m.R.n).forEach(({qs, ...ps}) => {
    // en modos cortos: la primera pregunta (idea principal) y las demás al azar, en su orden
    if (m.R.per < qs.length) { const rest = sample(qs.slice(1), m.R.per - 1); qs = [qs[0], ...qs.filter(q => rest.includes(q))] }
    qs.forEach(q => R.push({...q, ps}));
  });
  return {mk, ex: full ? ex ?? null : null, L, Lqs, SW, R};
}

// Puntaje aproximado: escala lineal de 31 al máximo de cada sección (no es la tabla oficial de ETS)
export const SECS = [["L", "Listening", 68], ["SW", "Structure y Written Expression", 68], ["R", "Reading", 67]] as const;
export const scale = (c: number, n: number, max: number) => Math.round(31 + (max - 31) * c / n);
export const perQ = (n: number, max: number) => (max - 31) / n * 10 / 3;
export const need = (n: number, max: number, target = 45) => Math.ceil((target - 31) / (max - 31) * n);
export const total = (l: number, s: number, r: number) => Math.round((l + s + r) * 10 / 3);
