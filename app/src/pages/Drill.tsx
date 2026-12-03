// Práctica (drill): filtros a la izquierda, tarjeta de pregunta a la derecha.
import {useEffect, useState, type CSSProperties} from "react";
import {QUESTIONS, PASSAGES, SECTIONS, LEVELS, SEC_NAME, SEC_LETTER, LEVEL_NAME, strategy, optionText, optionNote, segments,
  type DrillQuestion, type Section, type Level} from "../lib/content";
import {loadDrill, saveDrill, emptyDrill, type DrillProgress} from "../lib/store";
import {play, stop} from "../lib/audio";
import {shuffle} from "../lib/exam";
import {L4, Rich, Sentence, PassageView, Transcript} from "../lib/ui";

type Card = {q: DrillQuestion; p: number[]}; // p: orden en que se muestran las opciones
type Answer = {sel: number; done?: boolean; ok?: boolean};
const secColor = (s: Section) => ({"--c": `var(--color-sec-${SEC_LETTER[s]})`}) as CSSProperties;
const lvColor = (l: Level) => ({"--c": `var(--color-lv-${l})`}) as CSSProperties;
const SPEEDS: [number, string][] = [[0.89, "Lento"], [1, "Normal"], [1.11, "Rápido"]];

function deal(secs: Set<Section>, levels: Set<Level>, starOnly: boolean, mix: boolean, stars: string[]): Card[] {
  let items = QUESTIONS.filter(q => secs.has(q.section) && levels.has(q.level) && (!starOnly || stars.includes(q.id)));
  if (mix) items = shuffle(items);
  return items.map(q => ({q, p: q.section === "written" ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3])}));
}

export default function Drill() {
  const [prog, setProg] = useState<DrillProgress>(loadDrill);
  const [secs, setSecs] = useState(new Set(SECTIONS));
  const [levels, setLevels] = useState(new Set(LEVELS));
  const [starOnly, setStarOnly] = useState(false);
  const [mix, setMix] = useState(true);
  const [round, setRound] = useState(0); // "Nuevo mazo" vuelve a repartir
  const [deck, setDeck] = useState<Card[]>([]);
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [showTx, setShowTx] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [resetArm, setResetArm] = useState(false);

  useEffect(() => {
    setDeck(deal(secs, levels, starOnly, mix, prog.stars)); setPos(0); setAnswers({}); setShowTx(false); stop();
  }, [secs, levels, starOnly, round]);
  useEffect(() => stop, []);

  const update = (fn: (p: DrillProgress) => void) => setProg(p => { const n = structuredClone(p); fn(n); saveDrill(n); return n });
  const toggle = <T,>(set: Set<T>, v: T, keepOne = false) => { const n = new Set(set); n.has(v) ? (!keepOne || n.size > 1) && n.delete(v) : n.add(v); return n };
  const go = (d: number) => { const t = pos + d; if (t < 0 || t > deck.length) return; stop(); setPlaying(false); setShowTx(false); setPos(t); window.scrollTo({top: 0}) };

  const card = deck[pos], q = card?.q, st = q ? answers[q.id] : undefined, done = !!st?.done;
  const right = card ? card.p.indexOf(q!.answer) : -1;

  function check() {
    if (!q || !st || done) return;
    const ok = card.p[st.sel] === q.answer, k = SEC_LETTER[q.section];
    setAnswers(a => ({...a, [q.id]: {...st, done: true, ok}}));
    update(p => {
      p.seen++; p.sec[k][1]++;
      if (ok) { p.ok++; p.streak++; p.best = Math.max(p.best, p.streak); p.sec[k][0]++ } else { p.bad++; p.streak = 0 }
    });
  }
  function listen() {
    if (!q || q.section !== "listening") return;
    if (playing) { stop(); setPlaying(false); return }
    setPlaying(true);
    play([...q.lines, {speaker: "N", text: q.prompt}], speed).then(() => setPlaying(false));
  }

  const count = (f: (q: DrillQuestion) => boolean) => QUESTIONS.filter(f).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr] items-start">
      <aside className="lg:sticky lg:top-4 grid gap-6">
        <section>
          <h2 className="text-sm font-semibold text-mut mb-2">Secciones</h2>
          <div className="grid gap-2">
            {SECTIONS.map(s => {
              const [o, t] = prog.sec[SEC_LETTER[s]], pct = t ? Math.round(o / t * 100) : 0, on = secs.has(s);
              return (
                <button key={s} style={secColor(s)} aria-pressed={on} onClick={() => setSecs(toggle(secs, s))}
                  className={`text-left rounded-xl border px-3 py-2.5 cursor-pointer ${on ? "border-(--c) bg-(--c)/5" : "border-line opacity-60"}`}>
                  <span className="flex justify-between font-semibold"><span>{SEC_NAME[s]}</span><span className="tabular-nums text-(--c)">{t ? pct + "%" : "–"}</span></span>
                  <span className="block h-1.5 rounded-full bg-soft my-1.5 overflow-hidden"><i className="block h-full bg-(--c)" style={{width: pct + "%"}} /></span>
                  <small className="text-mut">{count(x => x.section === s)} preguntas · {t ? `${o} de ${t} bien` : "sin intentos"}</small>
                </button>);
            })}
          </div>
        </section>
        <section>
          <h2 className="text-sm font-semibold text-mut mb-2">Dificultad <small className="font-normal">puedes combinar</small></h2>
          <div className="flex flex-wrap gap-2">
            {LEVELS.map(l => (
              <button key={l} style={lvColor(l)} aria-pressed={levels.has(l)} onClick={() => setLevels(toggle(levels, l, true))}
                className={`btn text-[15px] ${levels.has(l) ? "border-(--c) text-(--c) font-semibold" : "text-mut"}`}>
                {LEVEL_NAME[l]} <small className="text-mut">{count(x => x.level === l && secs.has(x.section))}</small>
              </button>))}
          </div>
        </section>
        <section className="grid gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button className={`btn ${starOnly ? "border-star text-star font-semibold" : ""}`} aria-pressed={starOnly} onClick={() => setStarOnly(!starOnly)}>
              ★ Solo marcadas <small className="text-mut">{prog.stars.length}</small>
            </button>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="size-4 accent-acc" checked={mix} onChange={e => setMix(e.target.checked)} />Mezclar</label>
          </div>
          <button className="btn-pri" onClick={() => setRound(r => r + 1)}>Nuevo mazo</button>
        </section>
        <section>
          <h2 className="text-sm font-semibold text-mut mb-2">Tu historial</h2>
          <p className="flex flex-wrap gap-x-3 text-[13px] text-mut tabular-nums">
            <span>vistas <b className="text-ink">{prog.seen}</b></span><span>bien <b className="text-ok">{prog.ok}</b></span>
            <span>mal <b className="text-bad">{prog.bad}</b></span><span>racha <b className="text-star">{prog.streak}</b></span><span>mejor <b className="text-ink">{prog.best}</b></span>
          </p>
          <button className="text-[13px] text-mut underline mt-2 cursor-pointer" onClick={() => {
            if (resetArm) { update(p => Object.assign(p, emptyDrill(p.stars))); setResetArm(false) } else setResetArm(true);
          }}>{resetArm ? "Confirmar: borrar todo el progreso" : "Reiniciar progreso"}</button>
        </section>
      </aside>

      <main className="card overflow-hidden" style={q ? secColor(q.section) : undefined}>
        {!deck.length ? (
          <div className="p-10 text-center"><p>No hay preguntas con estos filtros.</p><p className="text-mut">Activa al menos una sección y una dificultad, o desmarca "Solo marcadas".</p></div>
        ) : !q ? (() => {
          const all = Object.values(answers).filter(a => a.done), ok = all.filter(a => a.ok).length;
          return (
            <div className="p-10 text-center grid gap-3 justify-items-center">
              <b className="text-5xl">{all.length ? Math.round(ok / all.length * 100) : 0}%</b>
              <p>Respondiste {ok} de {all.length} correctamente en este mazo.</p>
              <div className="flex gap-2"><button className="btn" onClick={() => go(-1)}>Atrás</button><button className="btn-pri" onClick={() => setRound(r => r + 1)}>Nuevo mazo</button></div>
            </div>);
        })() : (
          <>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 border-b border-line">
              <div className="flex gap-2">
                <button className="btn" disabled={!pos} onClick={() => go(-1)}>Atrás</button>
                <button className="btn" disabled={!done} onClick={() => setAnswers(a => { const n = {...a}; delete n[q.id]; return n })}>Repetir</button>
              </div>
              <div className="text-center tabular-nums"><b className="text-2xl">{pos + 1}</b><span className="text-mut">/{deck.length}</span></div>
              <div className="flex gap-2">
                <button className={`btn ${prog.stars.includes(q.id) ? "text-star" : ""}`} aria-label="Marcar" aria-pressed={prog.stars.includes(q.id)}
                  onClick={() => update(p => { const i = p.stars.indexOf(q.id); i < 0 ? p.stars.push(q.id) : p.stars.splice(i, 1) })}>
                  {prog.stars.includes(q.id) ? "★" : "☆"}
                </button>
                <button className="btn" onClick={() => go(1)}>Siguiente</button>
              </div>
            </div>
            <div className="h-1 bg-soft"><i className="block h-full bg-(--c)" style={{width: (pos + 1) / deck.length * 100 + "%"}} /></div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="tag bg-(--c)/10 text-(--c) border-transparent font-semibold">{SEC_NAME[q.section]}</span>
                <span className="tag">{q.part}</span>
                <span className="tag" style={lvColor(q.level)}><span className="text-(--c)">●</span> {LEVEL_NAME[q.level]}</span>
                <span className="tag">{q.topic}</span>
              </div>

              <div className={q.section === "reading" ? "grid gap-6 lg:grid-cols-2 items-start" : ""}>
                {q.section === "reading" && (() => { const ps = PASSAGES.get(q.passage)!; return <PassageView title={ps.title} paragraphs={ps.paragraphs} highlight={q.paragraph} /> })()}
                <div>
                  {q.section === "listening" && (
                    <div className="mb-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <button className="inline-flex items-center gap-2 rounded-full bg-ink text-bg px-5 min-h-11 font-semibold cursor-pointer" onClick={listen}>
                          {playing ? "■ Detener" : "▶ Escuchar"}
                        </button>
                        <select aria-label="Velocidad" className="btn" value={speed} onChange={e => setSpeed(+e.target.value)}>
                          {SPEEDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </select>
                        {!done && <button className="btn" onClick={() => setShowTx(!showTx)}>{showTx ? "Ocultar" : "Ver"} transcripción</button>}
                      </div>
                      <p className="text-[13px] text-mut mt-2">Escucha la conversación y la pregunta. En el examen real solo la oyes una vez.</p>
                      {(done || showTx) && <Transcript lines={q.lines} prompt={q.prompt} />}
                    </div>)}

                  {q.section === "written" ? (
                    <><p className="text-sm text-mut">Identifica la palabra o frase subrayada que es INCORRECTA.</p>
                      <p className="font-serif text-xl leading-[2.4] my-3"><Sentence text={q.sentence} /></p></>
                  ) : <p className="text-lg font-medium my-3">{q.section === "listening" && "Q: "}{q.prompt}</p>}

                  {!done && q.hint && <p className="rounded-lg bg-accbg text-[15px] px-4 py-3 my-3"><b>Pista del profesor:</b> <Rich text={q.hint} /></p>}
                  {(() => { const s = strategy(q); return s && (
                    <details className="my-3 text-[15px]"><summary className="cursor-pointer text-mut">Método para preguntas de {s.t}</summary>
                      <ol className="list-decimal pl-6 mt-2 grid gap-1">{s.s.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ol></details>) })()}

                  <div className="grid gap-2.5 my-4">
                    {card.p.map((oi, d) => {
                      const cls = done ? (d === right ? "opt-right" : st?.sel === d ? "opt-wrong" : "") : st?.sel === d ? "opt-sel" : "";
                      return (
                        <button key={d} className={`opt ${cls}`} disabled={done} onClick={() => setAnswers(a => ({...a, [q.id]: {sel: d}}))}>
                          <span className="font-extrabold text-acc">{L4[d]}</span><span>{optionText(q, oi)}</span>
                        </button>);
                    })}
                  </div>

                  {!done ? (
                    <div className="flex items-center gap-3">
                      <button className="btn-pri" disabled={st?.sel == null} onClick={check}>Revisar</button>
                      <span className="text-sm text-mut">{st?.sel == null ? "Elige una opción" : "Opción " + L4[st.sel]}</span>
                    </div>
                  ) : (
                    <div className={`rounded-xl p-5 ${st!.ok ? "bg-okbg" : "bg-badbg"}`}>
                      <h4 className={`text-lg font-bold mb-2 ${st!.ok ? "text-ok" : "text-bad"}`}>{st!.ok ? "Correcto" : "Incorrecto. La respuesta es " + L4[right]}</h4>
                      <p><Rich text={q.why} /></p>
                      {q.teach && <div className="my-3"><b>Explicación del profesor</b><ol className="list-decimal pl-6 mt-1 grid gap-1">{q.teach.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ol></div>}
                      {q.section === "written" && <p className="my-2">Corrección: <s>{segments(q.sentence)[q.answer]}</s> → <b>{q.fix}</b></p>}
                      <ul className="grid gap-1.5 my-3">
                        {card.p.map((oi, d) => (
                          <li key={d} className="grid grid-cols-[24px_1fr] gap-2"><b className="text-acc">{L4[d]}</b>
                            <span><b>{optionText(q, oi)}</b> <em className="text-mut">{d === right ? (q.section === "written" ? "Aquí está el error." : "Correcta.") : optionNote(q, oi)}</em></span></li>))}
                      </ul>
                      <p className="text-[15px]"><b>Trampa del examen:</b> {q.trap}</p>
                    </div>)}
                </div>
              </div>
            </div>
          </>)}
      </main>
    </div>);
}
