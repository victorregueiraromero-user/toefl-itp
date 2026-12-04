// Progreso en localStorage. Mismas claves y formato que la versión actual, así el progreso se comparte.
type Pair = [number, number]; // [bien, intentos]
export type DrillProgress = {seen: number; ok: number; bad: number; streak: number; best: number; sec: Record<"L" | "S" | "W" | "R", Pair>; stars: string[]};
export type ExamRecord = {d: number; mk: string; ex: string | null; L: number | null; S: number; R: number; total: number | null};

const DRILL = "toeflitp-drill-v1", EXAM = "toeflitp-exam-v1";
const read = <T,>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) || "null") } catch { return null } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* modo privado: no se guarda */ } };

export const emptyDrill = (stars: string[] = []): DrillProgress =>
  ({seen: 0, ok: 0, bad: 0, streak: 0, best: 0, sec: {L: [0, 0], S: [0, 0], W: [0, 0], R: [0, 0]}, stars});
export const loadDrill = (): DrillProgress => { const s = read<DrillProgress>(DRILL); return s?.sec ? s : emptyDrill() };
export const saveDrill = (s: DrillProgress) => write(DRILL, s);

export const loadExams = (): ExamRecord[] => read<ExamRecord[]>(EXAM) || [];
export const addExam = (r: ExamRecord) => write(EXAM, [...loadExams(), r].slice(-30));

// Palabras guardadas para repasar. box: caja de repaso (1 a 5), due: cuándo toca verla otra vez (ms).
export type SavedWord = {ctx: string; box: number; due: number};
const WORDS = "toeflitp-words-v1";
export const loadWords = (): Record<string, SavedWord> => read<Record<string, SavedWord>>(WORDS) || {};
export const saveWords = (w: Record<string, SavedWord>) => write(WORDS, w);
