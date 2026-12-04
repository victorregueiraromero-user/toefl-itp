// Práctica (drill): una pregunta a la vez sobre la "hoja de respuestas". Filtros e historial en un panel lateral.
import {useEffect, useRef, useState, type CSSProperties} from "react";
import {QUESTIONS, PASSAGES, SECTIONS, LEVELS, SEC_NAME, SEC_LETTER, LEVEL_NAME, strategy, optionText, optionNote, segments,
  type DrillQuestion, type Section, type Level} from "../lib/content";
import {loadDrill, saveDrill, emptyDrill, loadWords, saveWords, type DrillProgress} from "../lib/store";
import {keyWords, questionText, sentenceWith} from "../lib/vocab";
import {Words, WordSheet, KeyWords} from "../lib/words";
import {play, stop} from "../lib/audio";
import {shuffle} from "../lib/exam";
import {L4, Rich, Sentence, PassageView, Transcript, Option} from "../lib/ui";

type Card = {q: DrillQuestion; p: number[]}; // p: orden en que se muestran las opciones
type Answer = {sel: number; done?: boolean; ok?: boolean};
const secColor = (s: Section) => ({"--c": `var(--color-sec-${SEC_LETTER[s]})`}) as CSSProperties;
const lvColor = (l: Level) => ({"--c": `var(--color-lv-${l})`}) as CSSProperties;
const SPEEDS: [number, string][] = [[0.89, "Lento"], [1, "Normal"], [1.11, "Rápido"]];
const list = (xs: string[]) => new Intl.ListFormat("es", {type: "conjunction"}).format(xs);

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
  const [saved, setSaved] = useState(loadWords);
  const [sheet, setSheet] = useState<{w: string; form?: string; ctx: string} | null>(null);
  const wordEl = useRef<HTMLElement | null>(null); // palabra marcada mientras su significado está abierto
  const panel = useRef<HTMLDialogElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null), optsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDeck(deal(secs, levels, starOnly, mix, prog.stars)); setPos(0); setAnswers({}); setShowTx(false); stop();
  }, [secs, levels, starOnly, round]);
  useEffect(() => stop, []);

  const update = (fn: (p: DrillProgress) => void) => setProg(p => { const n = structuredClone(p); fn(n); saveDrill(n); return n });
  const toggle = <T,>(set: Set<T>, v: T, keepOne = false) => { const n = new Set(set); n.has(v) ? (!keepOne || n.size > 1) && n.delete(v) : n.add(v); return n };
  const go = (d: number) => { const t = pos + d; if (t < 0 || t > deck.length) return; closeWord(); stop(); setPlaying(false); setShowTx(false); setPos(t); window.scrollTo({top: 0}) };

  const card = deck[pos], q = card?.q, st = q ? answers[q.id] : undefined, done = !!st?.done;
  const right = card ? card.p.indexOf(q!.answer) : -1;
  // al revisar, el botón Revisar desaparece: el foco pasa al resultado para no perderse
  useEffect(() => { if (done) resultRef.current?.focus() }, [done]);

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
  // La oración de la pregunta donde aparece la palabra se guarda con ella como ejemplo
  function openWord(w: string, form: string, el?: HTMLElement) {
    wordEl.current?.classList.remove("word-on"); el?.classList.add("word-on"); wordEl.current = el ?? null;
    const texts = [...questionText(q!, true), ...(q!.section === "reading" ? PASSAGES.get(q!.passage)!.paragraphs : [])];
    const f = form.toLowerCase();
    setSheet({w, form, ctx: sentenceWith(texts.find(t => t.toLowerCase().includes(f)) ?? form, form)});
  }
  // si el panel tapa la palabra tocada, la página sube lo justo para dejarla a la vista
  useEffect(() => {
    const el = wordEl.current, box = document.querySelector("[aria-labelledby=ws-title] > div");
    if (!el || !box) return;
    const over = el.getBoundingClientRect().bottom - (innerHeight - box.getBoundingClientRect().height - 24);
    if (over > 0) scrollBy({top: over});
  }, [sheet]);
  function closeWord() { wordEl.current?.classList.remove("word-on"); wordEl.current = null; setSheet(null) }
  function toggleSave(w: string, ctx: string) {
    setSaved(s => { const n = {...s}; if (n[w]) delete n[w]; else n[w] = {ctx, box: 1, due: Date.now()}; saveWords(n); return n });
  }
  function retry() {
    setAnswers(a => { const n = {...a}; delete n[q!.id]; return n });
    setTimeout(() => optsRef.current?.querySelector("button")?.focus()); // el foco vuelve a la opción A
  }

  const count = (f: (q: DrillQuestion) => boolean) => QUESTIONS.filter(f).length;
  const deckLabel = [
    secs.size === SECTIONS.length ? "Todas las secciones" : list(SECTIONS.filter(s => secs.has(s)).map(s => SEC_NAME[s])),
    levels.size === LEVELS.length ? "todas las dificultades" : list(LEVELS.filter(l => levels.has(l)).map(l => LEVEL_NAME[l].toLowerCase())),
    ...(starOnly ? ["solo marcadas"] : []),
  ].join(", ");
  const starred = !!q && prog.stars.includes(q.id);
  const col = q?.section === "reading" ? "" : "max-w-[42rem] mx-auto"; // Reading usa todo el ancho: texto y pregunta lado a lado

  return (
    <div>
      <h1 className="sr-only">Práctica</h1>
      <div className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-6 ${col}`}>
        <p className="text-sm text-mut"><b className="text-ink">Mazo:</b> {deckLabel}.</p>
        <button className="btn text-sm" aria-haspopup="dialog" onClick={() => panel.current?.showModal()}>Filtros e historial</button>
      </div>

      <dialog ref={panel} aria-labelledby="panel-title" onClick={e => e.target === panel.current && panel.current.close()}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(24rem,100%)] p-0 bg-bg text-ink border-l border-line overflow-y-auto overscroll-contain backdrop:bg-black/40">
        <div className="grid gap-7 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="panel-title" className="text-q font-bold">Filtros e historial</h2>
            <button className="btn" onClick={() => panel.current?.close()}>Cerrar</button>
          </div>
          <section>
            <h3 className="text-sm font-bold text-mut mb-2">Secciones</h3>
            <div className="grid gap-2">
              {SECTIONS.map(s => {
                const [o, t] = prog.sec[SEC_LETTER[s]], pct = t ? Math.round(o / t * 100) : 0, on = secs.has(s);
                return (
                  <button key={s} style={secColor(s)} aria-pressed={on} onClick={() => setSecs(toggle(secs, s))}
                    className={`text-left rounded-xl border px-3 py-2.5 cursor-pointer ${on ? "border-(--c) bg-(--c)/5" : "border-edge border-dashed"}`}>
                    <span className="flex justify-between gap-3 font-bold">
                      <span><span aria-hidden="true" className={on ? "text-(--c)" : "text-mut"}>{on ? "✓ " : "○ "}</span>{SEC_NAME[s]}{!on && <span className="font-normal text-mut"> · excluida</span>}</span>
                      <span className="tabular-nums text-(--c)">{t ? pct + "%" : "–"}</span></span>
                    <span className="block h-1.5 rounded-full bg-soft my-1.5 overflow-hidden"><i className="block h-full bg-(--c)" style={{width: pct + "%"}} /></span>
                    <small className="text-[0.8125rem] text-mut">{count(x => x.section === s)} preguntas · {t ? `${o} de ${t} bien` : "sin intentos"}</small>
                  </button>);
              })}
            </div>
          </section>
          <section>
            <h3 className="text-sm font-bold text-mut mb-2">Dificultad <span className="font-normal">(puedes combinar)</span></h3>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map(l => (
                <button key={l} style={lvColor(l)} aria-pressed={levels.has(l)} onClick={() => setLevels(toggle(levels, l, true))}
                  className={`btn text-[0.9375rem] ${levels.has(l) ? "border-(--c) text-(--c) font-bold" : "text-mut border-dashed"}`}>
                  {LEVEL_NAME[l]} <small className="text-mut">{count(x => x.level === l && secs.has(x.section))}</small>
                </button>))}
            </div>
          </section>
          <section className="grid gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button className={`btn ${starOnly ? "border-star text-star font-bold" : ""}`} aria-pressed={starOnly} onClick={() => setStarOnly(!starOnly)}>
                ★ Solo marcadas <small className="text-mut">{prog.stars.length}</small>
              </button>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="size-4 accent-acc" checked={mix} onChange={e => setMix(e.target.checked)} />Mezclar</label>
            </div>
            <button className="btn-pri" onClick={() => { setRound(r => r + 1); panel.current?.close() }}>Nuevo mazo</button>
          </section>
          <section>
            <h3 className="text-sm font-bold text-mut mb-2">Tu historial</h3>
            <p className="flex flex-wrap gap-x-4 text-sm text-mut tabular-nums">
              <span>vistas <b className="text-ink">{prog.seen}</b></span><span>bien <b className="text-ok">{prog.ok}</b></span>
              <span>mal <b className="text-bad">{prog.bad}</b></span><span>racha <b className="text-star">{prog.streak}</b></span><span>mejor <b className="text-ink">{prog.best}</b></span>
            </p>
            <button className="text-sm text-mut underline mt-3 cursor-pointer" onClick={() => {
              if (resetArm) { update(p => Object.assign(p, emptyDrill(p.stars))); setResetArm(false) } else setResetArm(true);
            }}>{resetArm ? "Confirmar: borrar todo el progreso" : "Reiniciar progreso"}</button>
          </section>
        </div>
      </dialog>

      <main style={q ? secColor(q.section) : undefined} className={`lookup ${col}`} onClick={e => {
        const el = (e.target as Element).closest<HTMLElement>(".word");
        if (el && q) openWord(el.dataset.w!, el.textContent!, el);
      }}>
        <p role="status" className="sr-only">{done ? (st!.ok ? "Correcto" : "Incorrecto. La respuesta es " + L4[right]) : ""}</p>
        {!deck.length ? (
          <div className="py-10 grid gap-3 justify-items-start">
            <h2 className="text-q font-bold">No hay preguntas con estos filtros</h2>
            <p className="text-mut">Activa al menos una sección y una dificultad, o desmarca "Solo marcadas".</p>
            <button className="btn-pri" onClick={() => panel.current?.showModal()}>Cambiar filtros</button>
          </div>
        ) : !q ? (() => {
          const all = Object.values(answers).filter(a => a.done), ok = all.filter(a => a.ok).length;
          return (
            <div className="py-10 grid gap-3 justify-items-start">
              <h2 className="text-q font-bold">Terminaste el mazo</h2>
              <p className="text-d font-bold tabular-nums">{all.length ? Math.round(ok / all.length * 100) : 0}%</p>
              <p>Respondiste bien {ok} de {all.length}.</p>
              <div className="flex gap-2"><button className="btn" onClick={() => go(-1)}>Anterior</button><button className="btn-pri" onClick={() => setRound(r => r + 1)}>Nuevo mazo</button></div>
            </div>);
        })() : (
          <>
            <div className="flex items-center gap-3 text-sm text-mut tabular-nums mb-5">
              <span><b className="text-ink text-base">{pos + 1}</b> de {deck.length}</span>
              <span className="flex-1 h-1 rounded-full bg-soft overflow-hidden"><i className="block h-full bg-(--c)" style={{width: (pos + 1) / deck.length * 100 + "%"}} /></span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mb-4">
              <b className="text-(--c)">{SEC_NAME[q.section]}</b>
              {q.part !== SEC_NAME[q.section] && <span className="text-mut">{q.part}</span>}
              <span style={lvColor(q.level)}><span aria-hidden="true" className="text-(--c)">● </span>{LEVEL_NAME[q.level]}</span>
              <span className="text-mut">{q.topic}</span>
              <button className={`ml-auto btn min-h-9 px-2.5 text-sm ${starred ? "text-star border-star" : ""}`} aria-pressed={starred}
                onClick={() => update(p => { const i = p.stars.indexOf(q.id); i < 0 ? p.stars.push(q.id) : p.stars.splice(i, 1) })}>
                <span aria-hidden="true">{starred ? "★" : "☆"}</span> Marcar
              </button>
            </div>

            <div className={q.section === "reading" ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start" : ""}>
              {q.section === "reading" && (() => { const ps = PASSAGES.get(q.passage)!; return <PassageView title={ps.title} paragraphs={ps.paragraphs} highlight={q.paragraph} /> })()}
              <div className="max-w-[42rem]">
                {q.section === "listening" && (
                  <div className="mb-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <button className="inline-flex items-center gap-2 rounded-full bg-ink text-bg px-5 min-h-11 font-bold cursor-pointer" onClick={listen}>
                        <span aria-hidden="true">{playing ? "■" : "▶"}</span>{playing ? "Detener" : "Escuchar"}
                      </button>
                      <select aria-label="Velocidad" className="btn" value={speed} onChange={e => setSpeed(+e.target.value)}>
                        {SPEEDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                      {!done && <button className="btn" onClick={() => setShowTx(!showTx)}>{showTx ? "Ocultar" : "Ver"} transcripción</button>}
                    </div>
                    <p className="text-sm text-mut mt-2">Escucha la conversación y la pregunta. En el examen real solo la oyes una vez.</p>
                    {(done || showTx) && <Transcript lines={q.lines} prompt={q.prompt} />}
                  </div>)}

                {q.section === "written" ? (
                  <><p className="text-sm text-mut">Identifica la palabra o frase subrayada que es INCORRECTA.</p>
                    <p className="font-serif text-q leading-[2.4] my-3"><Sentence text={q.sentence} /></p></>
                ) : <p className="font-serif text-q font-medium my-3">{q.section === "listening" && "Q: "}<Words text={q.prompt} /></p>}

                {!done && q.hint && <p className="border-l-2 border-acc bg-accbg rounded-r-lg text-[0.9375rem] px-4 py-3 my-4"><b>Pista del profesor:</b> <Rich text={q.hint} /></p>}
                {(() => { const s = strategy(q); return s && (
                  <details className="my-3 text-[0.9375rem]"><summary className="cursor-pointer text-mut">Método para preguntas de {s.t}</summary>
                    <ol className="list-decimal pl-6 mt-2 grid gap-1">{s.s.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ol></details>) })()}

                {!done && (() => { const kw = keyWords(q); return (
                  <details className="my-3 text-[0.9375rem]">
                    <summary className="cursor-pointer text-mut">Palabras de esta pregunta{kw.length ? ` (${kw.length})` : ""}</summary>
                    <p className="text-mut my-2">También puedes tocar cualquier palabra del texto para ver qué significa.</p>
                    {kw.length > 0 && <KeyWords words={kw} saved={w => !!saved[w]} onOpen={w => openWord(w, w)} />}
                  </details>) })()}

                <div ref={optsRef} className="grid gap-1 my-5 -mx-3">
                  {card.p.map((oi, d) => {
                    // además de la marca roja, un texto dice cuál elegiste y cuál era la correcta
                    const result = !done ? undefined : d === right ? "right" : st?.sel === d ? "wrong" : undefined;
                    const label = !result ? undefined : result === "wrong" ? "✗ Tu respuesta" : st?.sel === d ? "✓ Tu respuesta, correcta" : "✓ Correcta";
                    return (
                      <Option key={d} d={d} sel={st?.sel === d} result={result} label={label} disabled={done}
                        onPick={() => setAnswers(a => ({...a, [q.id]: {sel: d}}))}>{optionText(q, oi)}</Option>);
                  })}
                </div>

                {!done ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <button className="btn-pri" disabled={st?.sel == null} onClick={check}>Revisar</button>
                    <span className="text-sm text-mut">{st?.sel == null ? "Elige una opción" : "Opción " + L4[st.sel]}</span>
                    <span className="flex gap-2 ml-auto">
                      <button className="btn" disabled={!pos} onClick={() => go(-1)}>Anterior</button>
                      <button className="btn" onClick={() => go(1)}>Saltar</button>
                    </span>
                  </div>
                ) : (
                  <>
                    <section className={`border-l-[3px] pl-5 py-1 ${st!.ok ? "border-ok" : "border-bad"}`}>
                      <h2 ref={resultRef} tabIndex={-1} className={`text-q font-bold mb-2 ${st!.ok ? "text-ok" : "text-bad"}`}>{st!.ok ? "Correcto" : "Incorrecto. La respuesta es " + L4[right]}</h2>
                      <p><Rich text={q.why} /></p>
                      {q.teach && <div className="my-3"><b>Explicación del profesor</b><ol className="list-decimal pl-6 mt-1 grid gap-1">{q.teach.map((x, i) => <li key={i}><Rich text={x} /></li>)}</ol></div>}
                      {q.section === "written" && <p className="my-2">Corrección: <s>{segments(q.sentence)[q.answer]}</s> → <b>{q.fix}</b></p>}
                      <ul className="grid gap-1.5 my-3">
                        {card.p.map((oi, d) => (
                          <li key={d} className="grid grid-cols-[1.5rem_1fr] gap-2"><b className="text-acc">{L4[d]}</b>
                            <span><b>{optionText(q, oi)}</b> <em className="text-mut">{d === right ? (q.section === "written" ? "Aquí está el error." : "Correcta.") : optionNote(q, oi)}</em></span></li>))}
                      </ul>
                      {(() => { const kw = keyWords(q); return kw.length > 0 && (
                        <div className="my-4"><b>Palabras de esta pregunta</b>
                          <div className="mt-1"><KeyWords words={kw} saved={w => !!saved[w]} onOpen={w => openWord(w, w)} /></div></div>) })()}
                      <p className="text-[0.9375rem]"><b>Trampa del examen:</b> {q.trap}</p>
                    </section>
                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <button className="btn-pri" onClick={() => go(1)}>Siguiente</button>
                      <button className="btn whitespace-nowrap" onClick={retry}>Intentar de nuevo</button>
                      <button className="btn ml-auto" disabled={!pos} onClick={() => go(-1)}>Anterior</button>
                    </div>
                  </>)}
              </div>
            </div>
          </>)}
        {sheet && <div className="h-72" />}
      </main>
      {sheet && <WordSheet word={sheet.w} form={sheet.form} saved={!!saved[sheet.w]} onSave={() => toggleSave(sheet.w, sheet.ctx)} onClose={closeWord} />}
    </div>);
}
