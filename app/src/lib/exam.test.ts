import {describe, it, expect} from "vitest";
import e1 from "../../../content/exams/e1.json";
import e2 from "../../../content/exams/e2.json";
import type {Exam} from "../../../content/schema";
import {build, scale, need, total, MODES} from "./exam";

const EXAMS = [e1, e2] as unknown as Exam[];

describe("motor del examen", () => {
  it("el modo completo tiene 50 + 40 + 50 preguntas", () => {
    for (const ex of ["E1", "E2"]) {
      const s = build("full", EXAMS, ex);
      expect([s.Lqs.length, s.SW.length, s.R.length], ex).toEqual([50, 40, 50]);
    }
  });
  it("los modos cortos tienen la cantidad anunciada", () => {
    for (const mk of ["m15", "m45"] as const) {
      const m = MODES[mk], s = build(mk, EXAMS);
      expect(s.Lqs.length).toBe(m.L.A + (m.L.B + m.L.C) * 4);
      expect(s.SW.length).toBe(m.S + m.W);
      expect(s.R.length).toBe(m.R.n * m.R.per);
    }
  });
  it("la opción marcada como correcta es la del contenido", () => {
    const s = build("full", EXAMS, "E1");
    const src = EXAMS[0];
    expect(s.Lqs[0].options[s.Lqs[0].ans]).toBe(src.listening.partA[0].options[0]);
    const r = s.R[0]; expect(r.options[r.ans]).toBe(src.reading[0].questions[0].options[0]);
  });
  it("la letra correcta se reparte entre A, B, C y D", () => {
    const s = build("full", EXAMS, "E1");
    for (const list of [s.Lqs, s.R]) {
      const n = [0, 0, 0, 0]; list.forEach(q => n[q.ans]++);
      expect(Math.max(...n) - Math.min(...n)).toBeLessThanOrEqual(1);
    }
  });
  it("cada pregunta conserva el mismo orden de opciones entre intentos", () => {
    const a = build("full", EXAMS, "E2"), b = build("full", EXAMS, "E2");
    expect(a.SW.map(q => q.key + q.ans)).toEqual(b.SW.map(q => q.key + q.ans));
  });
});

describe("puntaje", () => {
  it("todo bien da el máximo y todo mal da 31", () => {
    expect([scale(50, 50, 68), scale(0, 50, 68), scale(50, 50, 67)]).toEqual([68, 31, 67]);
  });
  it("con los aciertos mínimos de cada sección se llega a 450", () => {
    const l = scale(need(50, 68), 50, 68), s = scale(need(40, 68), 40, 68), r = scale(need(50, 67), 50, 67);
    expect(total(l, s, r)).toBeGreaterThanOrEqual(450);
  });
});
