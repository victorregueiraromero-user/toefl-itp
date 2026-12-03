// Esquema del contenido. Lo usan las pruebas hoy y la app nueva (Vite + React) después.
import {z} from "zod";

const text = z.string().trim().min(1);
export const Speaker = z.enum(["W", "M", "P", "N"]); // woman, man, professor, narrator
export const Line = z.strictObject({speaker: Speaker, text});
const answer = z.number().int().min(0).max(3);
const paragraph = z.number().int().min(1);
// Written Expression: cuatro segmentos {A:...} {B:...} {C:...} {D:...} dentro de la oración
const sentence = text.refine(s => [...s.matchAll(/\{([A-D]):[^}]+\}/g)].map(m => m[1]).join("") === "ABCD",
  "la oración debe tener los segmentos {A:} {B:} {C:} {D:} en orden");

export const Section = z.enum(["listening", "structure", "written", "reading"]);
export const Level = z.enum(["easy", "normal", "hard", "exam"]);

const base = {id: text, level: Level, part: text, topic: text, why: text, trap: text, hint: text,
  teach: z.array(text).min(1).optional()};
// drill: cada opción trae la nota del profesor; la correcta lleva nota vacía
const DrillOption = z.strictObject({text, note: z.string()});
const choice = {prompt: text, options: z.array(DrillOption).length(4), answer};

export const DrillQuestion = z.discriminatedUnion("section", [
  z.strictObject({...base, section: z.literal("listening"), lines: z.array(Line).min(1), ...choice}),
  z.strictObject({...base, section: z.literal("structure"), ...choice}),
  z.strictObject({...base, section: z.literal("reading"), passage: text, paragraph: paragraph.optional(), ...choice}),
  z.strictObject({...base, section: z.literal("written"), sentence, answer, fix: text, notes: z.array(z.string()).length(4)}),
]);
export const Passage = z.strictObject({id: text, title: text, paragraphs: z.array(text).min(2)});

// examen: sin notas por opción; answer explícito
const ExamChoice = z.strictObject({prompt: text, options: z.array(text).length(4), answer, why: text});
const Talk = z.strictObject({intro: text, lines: z.array(Line).min(1), questions: z.array(ExamChoice).length(4)});
export const Exam = z.strictObject({
  id: text, title: text,
  listening: z.strictObject({
    partA: z.array(ExamChoice.extend({lines: z.array(Line).min(2)})),
    partB: z.array(Talk), partC: z.array(Talk),
  }),
  structure: z.array(ExamChoice),
  written: z.array(z.strictObject({sentence, answer, fix: text, why: text})),
  reading: z.array(z.strictObject({title: text, paragraphs: z.array(text).min(3),
    questions: z.array(ExamChoice.extend({paragraph: paragraph.optional()})).length(10)})),
});

export type DrillQuestion = z.infer<typeof DrillQuestion>;
export type Passage = z.infer<typeof Passage>;
export type Exam = z.infer<typeof Exam>;
