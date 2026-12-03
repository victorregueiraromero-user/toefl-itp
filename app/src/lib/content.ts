// Contenido del drill (JSON de content/) y etiquetas que usa la interfaz.
import listening from "../../../content/drill/listening.json";
import structure from "../../../content/drill/structure.json";
import written from "../../../content/drill/written.json";
import reading from "../../../content/drill/reading.json";
import passages from "../../../content/drill/passages.json";
import type {DrillQuestion, Passage} from "../../../content/schema";
import "../../../strategy.js"; // define window.STRAT (compartido con la versión actual)

export type {DrillQuestion, Passage};
export type Section = DrillQuestion["section"];
export type Level = DrillQuestion["level"];

export const QUESTIONS = [...listening, ...structure, ...written, ...reading] as unknown as DrillQuestion[];
export const PASSAGES = new Map((passages as Passage[]).map(p => [p.id, p]));

export const SECTIONS: Section[] = ["listening", "structure", "written", "reading"];
export const LEVELS: Level[] = ["easy", "normal", "hard", "exam"];
export const SEC_NAME: Record<Section, string> = {listening: "Listening", structure: "Structure", written: "Written Expression", reading: "Reading"};
export const SEC_LETTER: Record<Section, "L" | "S" | "W" | "R"> = {listening: "L", structure: "S", written: "W", reading: "R"};
export const LEVEL_NAME: Record<Level, string> = {easy: "Fácil", normal: "Normal", hard: "Difícil", exam: "Nivel examen"};
export const SPEAKER: Record<string, string> = {W: "Woman", M: "Man", P: "Professor", N: "Narrator"};

declare global {
  interface Window {
    STRAT?: (q: {sec: string; topic: string; part: string}) => {t: string; s: string[]} | null;
  }
}
export const strategy = (q: DrillQuestion) => window.STRAT?.({sec: SEC_LETTER[q.section], topic: q.topic, part: q.part}) ?? null;

export const segments = (sentence: string) => [...sentence.matchAll(/\{([A-D]):([^}]+)\}/g)].map(m => m[2]);
export const optionText = (q: DrillQuestion, i: number) => q.section === "written" ? segments(q.sentence)[i] : q.options[i].text;
export const optionNote = (q: DrillQuestion, i: number) => q.section === "written" ? q.notes[i] : q.options[i].note;
