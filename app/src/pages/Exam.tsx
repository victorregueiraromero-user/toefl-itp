// Modo examen: Listening (avanza solo, audio una vez) → Structure y Written Expression → Reading → resultado.
import {useEffect, useRef, useState, type CSSProperties} from "react";
import e1 from "../../../content/exams/e1.json";
import e2 from "../../../content/exams/e2.json";
import type {Exam} from "../../../content/schema";
import {MODES, SECS, build, scale, perQ, need, total, type ModeKey, type Session, type LBlock, type SWQ, type RQ} from "../lib/exam";
import {loadExams, addExam, type ExamRecord} from "../lib/store";
import {play, stop, type Line} from "../lib/audio";
import {L4, Rich, Sentence, PassageView, Option} from "../lib/ui";
import {segments, SPEAKER} from "../lib/content";

const EXAMS = [e1, e2] as unknown as Exam[];
const DIR_A = "Part A. Directions: In Part A you will hear short conversations between two people. After each conversation, you will hear a question about the conversation. Choose the best answer.";
const DIR_B = "Part B. Directions: In this part, you will hear longer conversations. After each conversation, you will hear several questions.";
const DIR_C = "Part C. Directions: In this part, you will hear several talks. After each talk, you will hear some questions.";
const ANSWER_SECONDS = 12;

type Phase = "home" | "version" | "introL" | "L" | "introSW" | "SW" | "introR" | "R" | "results";
type Sec = "L" | "SW" | "R";
type Answers = Record<Sec, Record<string, number>>;
type ListenView = {narr?: string; gi?: number; qi?: number; status?: string};
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const color = (k?: string) => ({"--c": k ? `var(--color-sec-${k})` : "var(--color-acc)"}) as CSSProperties;
const clock = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") };

export default function ExamPage() {
  const [phase, setPhase] = useState<Phase>("home");
  const [X, setX] = useState<Session | null>(null);
  const [ans, setAns] = useState<Answers>({L: {}, SW: {}, R: {}});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [cur, setCur] = useState(0);
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [lv, setLv] = useState<ListenView>({});
  const [endArm, setEndArm] = useState(false);
  const [result, setResult] = useState<ExamRecord & {c: Record<Sec, number>} | null>(null);

  const active = phase !== "home" && phase !== "version" && phase !== "results";
  const view = useRef<HTMLElement>(null);
  // cada fase es una vista nueva: el foco va a su título para que el teclado y el lector de pantalla empiecen ahí
  useEffect(() => { view.current?.querySelector<HTMLElement>("h1")?.focus() }, [phase]);
  useEffect(() => {
    if (!active) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [active]);
  useEffect(() => stop, []);

  function start(mk: ModeKey, ex?: string) {
    setX(build(mk, EXAMS, ex)); setAns({L: {}, SW: {}, R: {}}); setFlags({}); setResult(null); setPhase("introL");
  }

  // Listening: corre solo; cada audio suena una vez y hay 12 s para contestar
  useEffect(() => {
    if (phase !== "L" || !X) return;
    let alive = true;
    const say = async (lines: Line[]) => { await play(lines); return alive };
    const countdown = async (gi: number, qi: number) => {
      for (let s = ANSWER_SECONDS; s > 0; s--) { if (!alive) return false; setLv({gi, qi, status: `Elige tu respuesta: ${s} s`}); await wait(1000) }
      return alive;
    };
    (async () => {
      for (let gi = 0; gi < X.L.length; gi++) {
        const it = X.L[gi], prev = X.L[gi - 1];
        if (it.kind === "A") {
          if (gi === 0) { setLv({narr: DIR_A}); if (!await say([{speaker: "N", text: DIR_A}])) return }
          setLv({gi, qi: 0, status: "Escucha..."});
          if (!await say(it.item.lines) || !await say([{speaker: "N", text: it.item.prompt}]) || !await countdown(gi, 0)) return;
        } else {
          if (!prev || prev.kind !== "G" || prev.part !== it.part) {
            const d = it.part === "B" ? DIR_B : DIR_C; setLv({narr: d}); if (!await say([{speaker: "N", text: d}])) return;
          }
          setLv({gi, qi: -1, status: "Escucha la conversación o charla..."});
          if (!await say([{speaker: "N", text: it.g.intro}]) || !await say(it.g.lines)) return;
          for (let qi = 0; qi < it.g.qs.length; qi++) {
            setLv({gi, qi, status: "Escucha la pregunta..."});
            if (!await say([{speaker: "N", text: `Question ${it.nums[qi]}. ${it.g.qs[qi].prompt}`}]) || !await countdown(gi, qi)) return;
          }
        }
      }
      if (alive) setPhase("introSW");
    })();
    return () => { alive = false; stop() };
  }, [phase, X]);

  // cronómetro de Structure/Written y de Reading
  useEffect(() => {
    if (phase !== "SW" && phase !== "R") return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => {
    if ((phase === "SW" || phase === "R") && now >= deadline) finish(phase);
  }, [now]);

  function begin(sec: "SW" | "R", min: number) { setCur(0); setEndArm(false); setDeadline(Date.now() + min * 60000); setNow(Date.now()); setPhase(sec) }
  function finish(sec: "SW" | "R") {
    if (sec === "SW") { setPhase("introR"); return }
    const s = X!, c = {L: s.Lqs.filter(q => ans.L[q.key] === q.ans).length, SW: s.SW.filter(q => ans.SW[q.key] === q.ans).length, R: s.R.filter(q => ans.R[q.key] === q.ans).length};
    const L = scale(c.L, s.Lqs.length, 68), S = scale(c.SW, s.SW.length, 68), R = scale(c.R, s.R.length, 67);
    const rec: ExamRecord = {d: Date.now(), mk: s.mk, ex: s.ex, L, S, R, total: total(L, S, R)};
    addExam(rec); setResult({...rec, c}); setPhase("results");
  }

  const wrap = (k: string | undefined, body: React.ReactNode, w = "max-w-[42rem]") =>
    <main ref={view} style={color(k)} className={`${w} mx-auto [&_h1]:outline-none`}>{body}</main>;
  // las secciones del examen sí son una secuencia: 1, 2, 3
  const intro = (n: number, title: string, body: React.ReactNode, go: () => void, label: string, k: string) => wrap(k,
    <div className="grid gap-3">
      <p className="text-sm font-bold text-(--c)">Sección {n} de 3</p>
      <h1 tabIndex={-1} className="text-d font-bold -mt-2 mb-2">{title}</h1>
      {body}
      <div className="flex flex-wrap gap-3 mt-4"><button className="btn-pri" onClick={go}>{label}</button>{n === 1 && <button className="btn" onClick={() => setPhase("home")}>Salir</button>}</div>
    </div>);

  if (phase === "home") return wrap(undefined, <Home onStart={start} onFull={() => setPhase("version")} />, "max-w-[60rem]");

  if (phase === "version") {
    const done = new Set(loadExams().map(r => r.ex));
    return wrap(undefined, <>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div><h1 tabIndex={-1} className="text-d font-bold">Elige la versión</h1><p className="text-mut">Cada versión tiene 140 preguntas distintas.</p></div>
        <button className="btn" onClick={() => setPhase("home")}>Volver</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {EXAMS.map(e => (
          <button key={e.id} className="rounded-xl border border-edge p-5 text-left cursor-pointer hover:bg-soft grid gap-1" onClick={() => start("full", e.id)}>
            <b className="text-q">{e.title}</b><span className="text-mut">{done.has(e.id) ? "Ya lo hiciste" : "Sin intentos"}</span>
            <span className="text-acc font-bold mt-2">Empezar {e.title}</span>
          </button>))}
      </div></>);
  }

  if (!X) return null;

  if (phase === "introL") return intro(1, "Listening Comprehension", <>
    <p>En esta sección vas a escuchar conversaciones y charlas en inglés. <b>Cada audio suena una sola vez.</b> Después de cada pregunta tienes unos {ANSWER_SECONDS} segundos para elegir la mejor respuesta. Puedes leer las opciones mientras escuchas.</p>
    <p><b>Part A:</b> conversaciones cortas entre dos personas. <b>Part B:</b> conversaciones largas. <b>Part C:</b> charlas. {X.L.length} grupos, {X.Lqs.length} preguntas.</p>
  </>, () => setPhase("L"), "Empezar Listening", "L");

  if (phase === "L") {
    if (lv.narr || lv.gi == null) return wrap("L", <>
      <Top left="Listening Comprehension" right="Instrucciones" />
      <Status on label="Escucha las instrucciones..." /><p className="mt-3 font-serif text-lg">{lv.narr}</p></>);
    const it: LBlock = X.L[lv.gi], qi = lv.qi ?? 0;
    const blocks = it.kind === "A" ? [{q: it.item, num: it.nums[0], idx: 0}] : it.g.qs.map((q, i) => ({q, num: it.nums[i], idx: i}));
    return wrap("L", <>
      <Top left={`Listening · Part ${it.kind === "A" ? "A" : it.part}`} right={`Pregunta ${blocks[Math.max(qi, 0)].num} de ${X.Lqs.length}`} />
      <div className="grid gap-6">
        <Status on={!!lv.status?.startsWith("Escucha")} label={lv.status || ""} />
        {blocks.map(b => {
          const now = it.kind === "A" || b.idx === qi;
          return (
            <div key={b.q.key} className={`border-l-[3px] pl-4 ${now ? "border-(--c)" : "border-transparent"}`}>
              <div className="font-bold mb-1 tabular-nums">{b.num}.{now && it.kind === "G" && <span className="ml-2 text-sm text-(--c)">Pregunta actual</span>}</div>
              <Options opts={b.q.options} sel={ans.L[b.q.key]} onPick={d => setAns(a => ({...a, L: {...a.L, [b.q.key]: d}}))} />
            </div>);
        })}
      </div></>);
  }

  if (phase === "introSW") {
    const nS = X.SW.filter(q => q.sec === "S").length;
    return intro(2, "Structure and Written Expression", <>
      <p><b>Tiempo: {MODES[X.mk].swMin} minutos</b> para {X.SW.length} preguntas ({nS} de Structure y {X.SW.length - nS} de Written Expression).</p>
      <p><b>Structure:</b> elige la palabra o frase que completa correctamente la oración. <b>Written Expression:</b> cada oración tiene cuatro partes subrayadas; elige la que es <b>incorrecta</b>.</p>
      <p>Puedes moverte entre preguntas y marcar las que quieras revisar. Cuando el tiempo llegue a cero, la sección se entrega sola.</p>
    </>, () => begin("SW", MODES[X.mk].swMin), "Empezar (inicia el cronómetro)", "SW");
  }

  if (phase === "introR") return intro(3, "Reading Comprehension", <>
    <p><b>Tiempo: {MODES[X.mk].rMin} minutos</b> para {X.R.length} preguntas sobre {new Set(X.R.map(q => q.ps)).size} texto(s).</p>
    <p>Lee cada texto y contesta según lo que el texto dice o implica. Recuerda: aproximadamente un minuto por pregunta.</p>
  </>, () => begin("R", MODES[X.mk].rMin), "Empezar (inicia el cronómetro)", "R");

  if (phase === "SW" || phase === "R") {
    const sec = phase, list: (SWQ | RQ)[] = X[sec], q = list[cur], sel = ans[sec][q.key];
    const answered = list.filter(x => ans[sec][x.key] != null).length, left = deadline - now;
    const pick = (d: number) => setAns(a => ({...a, [sec]: {...a[sec], [q.key]: d}}));
    return wrap(sec, <>
      <Top left={sec === "R" ? "Reading Comprehension" : "Structure and Written Expression"} right={`Pregunta ${cur + 1} de ${list.length} · contestadas ${answered}`}
        timer={<b role="timer" aria-label={`Tiempo restante ${clock(left)}`} className={`tabular-nums text-q ${left < 60000 ? "text-bad" : ""}`}>{clock(left)}</b>} />
      <div className={sec === "R" ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start" : ""}>
        {"ps" in q && <PassageView title={q.ps.title} paragraphs={q.ps.paragraphs} />}
        <div className="grid gap-4 max-w-[42rem]">
          {"sentence" in q ? <>
            <p className="text-sm text-mut">Written Expression: identifica la parte subrayada que es INCORRECTA.</p>
            <p className="font-serif text-q leading-[2.4]"><Sentence text={q.sentence} /></p>
            <Options opts={segments(q.sentence)} sel={sel} onPick={pick} />
          </> : <>
            {"sec" in q && <p className="text-sm text-mut">Structure: elige la opción que completa la oración.</p>}
            <p className="font-serif text-q font-medium">{q.prompt}</p>
            <Options opts={q.options} sel={sel} onPick={pick} />
          </>}
          <div className="flex flex-wrap gap-2">
            <button className="btn" disabled={!cur} onClick={() => setCur(cur - 1)}>Anterior</button>
            <button className="btn" disabled={cur >= list.length - 1} onClick={() => setCur(cur + 1)}>Siguiente</button>
            <button className={`btn ${flags[q.key] ? "border-star text-star" : ""}`} aria-pressed={!!flags[q.key]} onClick={() => setFlags(f => ({...f, [q.key]: !f[q.key]}))}>
              <span aria-hidden="true">⚑</span> Marcar para revisar</button>
          </div>
          {/* hoja de respuestas de la sección: rellena = contestada, ⚑ = marcada, borde grueso = la que estás viendo */}
          <nav aria-label="Preguntas de la sección" className="mt-2">
            <div className="flex flex-wrap gap-1.5">
              {list.map((x, i) => {
                const a = ans[sec][x.key] != null, f = !!flags[x.key];
                return (
                  <button key={x.key} onClick={() => setCur(i)} aria-current={i === cur ? "step" : undefined}
                    aria-label={`Pregunta ${i + 1}${a ? ", contestada" : ", sin contestar"}${f ? ", marcada" : ""}`}
                    className={`relative size-9 rounded-[50%] border-[1.5px] text-sm font-bold tabular-nums cursor-pointer ${a ? "bg-ink border-ink text-bg" : "border-acc text-acc"} ${i === cur ? "outline-2 outline-offset-2 outline-ink" : ""}`}>
                    {i + 1}{f && <span aria-hidden="true" className="absolute -top-2 -right-2 rounded-full bg-bg px-0.5 text-xs leading-4 text-star">⚑</span>}</button>);
              })}
            </div>
            <p className="text-[0.8125rem] text-mut mt-2">Rellena: contestada. ⚑: marcada para revisar.</p>
          </nav>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <button className="btn-pri" onClick={() => endArm ? finish(sec) : setEndArm(true)}>{endArm ? "Confirmar: terminar sección" : "Terminar sección"}</button>
            {endArm && <span className="text-sm text-mut">Sin contestar: {list.length - answered}. No podrás volver.</span>}
          </div>
        </div>
      </div></>, sec === "R" ? "max-w-none" : undefined);
  }

  if (phase === "results" && result) return wrap(undefined, <Results X={X} ans={ans} r={result} onHome={() => setPhase("home")} />, "max-w-[48rem]");
  return null;
}

function Top({left, right, timer}: {left: string; right: string; timer?: React.ReactNode}) {
  return <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-6 text-[0.9375rem]"><h1 tabIndex={-1} className="font-bold text-(--c)">{left}</h1><span className="text-mut">{right}</span>{timer}</div>;
}
function Status({on, label}: {on: boolean; label: string}) {
  return <div className="flex items-center gap-2"><span aria-hidden="true" className={`size-2.5 rounded-full ${on ? "bg-(--c) animate-pulse" : "bg-edge"}`} /><span>{label}</span></div>;
}
function Options({opts, sel, onPick}: {opts: string[]; sel?: number; onPick: (d: number) => void}) {
  return <div className="grid gap-1 -mx-3">{opts.map((o, d) => (
    <Option key={d} d={d} sel={sel === d} onPick={() => onPick(d)}>{o}</Option>))}</div>;
}

function ScoreTable({ns, got}: {ns: Record<Sec, number>; got?: Record<Sec, number>}) {
  return (
    <div className="overflow-x-auto my-3">
      <table className="w-full text-[0.9375rem] text-left tabular-nums [&_td]:py-2 [&_td]:pr-4 [&_th]:pr-4 [&_th]:pb-2 [&_th]:font-bold [&_th]:text-mut [&_tr]:border-b [&_tr]:border-line">
        <thead><tr><th>Sección</th><th>Preguntas</th><th>Vale cada acierto</th><th>Aciertos para 450</th>{got && <><th>Tus aciertos</th><th>Puntaje sección</th><th>¿Alcanza?</th></>}</tr></thead>
        <tbody>{SECS.map(([k, name, max]) => {
          const n = ns[k], nd = need(n, max), c = got?.[k];
          return (
            <tr key={k}><td>{name}</td><td>{n}</td><td>{perQ(n, max).toFixed(1)} pts</td><td>{nd} de {n} ({Math.round(nd / n * 100)}%)</td>
              {got && c != null && <><td>{c} de {n}</td><td>{scale(c, n, max)}</td><td className={c >= nd ? "text-ok" : "text-bad"}>{c >= nd ? "Sí" : `No, faltan ${nd - c}`}</td></>}</tr>);
        })}</tbody>
      </table>
    </div>);
}

function Home({onStart, onFull}: {onStart: (mk: ModeKey) => void; onFull: () => void}) {
  const hist = loadExams().slice(-5).reverse();
  return (
    <div className="grid gap-10">
      <div><h1 tabIndex={-1} className="text-d font-bold">Modo examen</h1><p className="text-mut max-w-[42rem]">Elige cuánto tiempo tienes. El examen avanza solo y no hay pistas hasta el final.</p></div>
      <div className="grid gap-3 md:grid-cols-3">
        {(Object.keys(MODES) as ModeKey[]).map(k => {
          const m = MODES[k], c = {L: m.L.A + (m.L.B + m.L.C) * 4, SW: m.S + m.W, R: m.R.n * m.R.per};
          return (
            <button key={k} onClick={() => k === "full" ? onFull() : onStart(k)}
              className={`rounded-xl border p-5 text-left cursor-pointer grid gap-2 content-start hover:bg-soft ${k === "full" ? "border-acc border-2" : "border-edge"}`}>
              {k === "full" && <span className="text-[0.8125rem] font-bold text-acc">Recomendado</span>}
              <span className="text-d font-bold tabular-nums">{m.time}</span><b>{m.name} · {m.tag}</b>
              <span className="grid gap-1 text-sm">{([["L", "Listening"], ["SW", "Gramática"], ["R", "Reading"]] as const).map(([s, n]) => (
                <span key={s} className="grid grid-cols-[5rem_1fr_1.5rem] items-center gap-2"><span className="text-mut">{n}</span>
                  <span className="h-1.5 rounded-full bg-soft overflow-hidden"><i className="block h-full" style={{width: c[s] / 50 * 100 + "%", background: `var(--color-sec-${s})`}} /></span><b className="tabular-nums">{c[s]}</b></span>))}</span>
              <span className="text-acc font-bold mt-1">Empezar {m.name.toLowerCase()}</span>
            </button>);
        })}
      </div>
      <section className="max-w-[42rem]">
        <h2 className="text-q font-bold mb-3">Reglas (igual que el examen real)</h2>
        <ul className="list-disc pl-5 grid gap-1.5">
          <li><b>Listening:</b> cada audio suena <b>una sola vez</b>, a velocidad normal. La pregunta solo se escucha, no se lee. Tienes unos 12 segundos para contestar y el examen avanza solo.</li>
          <li><b>Structure y Written Expression</b> comparten un solo cronómetro. <b>Reading</b> tiene el suyo.</li>
          <li>Dentro de una sección puedes moverte entre preguntas y cambiar respuestas. Cuando termina una sección, no puedes volver.</li>
          <li>No hay pistas ni explicaciones hasta el final. Al final ves tu puntaje estimado y la explicación de cada pregunta.</li>
          <li>Las preguntas del examen no están en la práctica. Haz primero el <b>Completo</b>: los modos de 15 y 45 minutos usan preguntas del mismo banco al azar.</li>
          <li>Usa audífonos y no recargues la página durante el examen.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-q font-bold mb-3">¿Cuánto vale cada pregunta? (examen completo)</h2>
        <p>Cada sección se convierte a una escala de 31 a 68 (Reading de 31 a 67), y el total es la suma de las tres × 10 ÷ 3. Para llegar a <b>450</b> necesitas en promedio <b>45 puntos por sección</b>.</p>
        <ScoreTable ns={{L: 50, SW: 40, R: 50}} />
        <p className="text-sm text-mut max-w-[42rem]">Aproximación lineal, no la tabla oficial de ETS (cambia en cada versión del examen). Puedes compensar: si te va mejor en una sección, necesitas menos aciertos en otra.</p>
      </section>
      {!!hist.length && (
        <section>
          <h2 className="text-q font-bold mb-3">Tus últimos intentos</h2>
          {hist.map(r => (
            <p key={r.d} className="text-[0.9375rem]">{new Date(r.d).toLocaleString("es")}, {MODES[r.mk as ModeKey]?.name}{r.ex ? ` (${EXAMS.find(e => e.id === r.ex)?.title})` : ""}: <b>{r.total ?? "-"}</b> <span className="text-mut">(L {r.L ?? "-"}, S {r.S}, R {r.R})</span></p>))}
        </section>)}
    </div>);
}

function Results({X, ans, r, onHome}: {X: Session; ans: Answers; r: ExamRecord & {c: Record<Sec, number>}; onHome: () => void}) {
  const [onlyBad, setOnlyBad] = useState(true);
  const t = r.total!, weakest = ([["Listening", r.L!], ["Structure / Written Expression", r.S], ["Reading", r.R]] as const).reduce((a, b) => b[1] < a[1] ? b : a);
  const items: {sec: Sec; q: SWQ | RQ | Session["Lqs"][number]; n: number; label: string; lines?: Line[]; text?: string}[] = [
    ...X.Lqs.map((q, i) => ({sec: "L" as const, q, n: i + 1, label: "Listening", lines: q.lines})),
    ...X.SW.map((q, i) => ({sec: "SW" as const, q, n: i + 1, label: q.sec === "S" ? "Structure" : "Written Expression"})),
    ...X.R.map((q, i) => ({sec: "R" as const, q, n: i + 1, label: "Reading", text: q.ps.title})),
  ];
  return (
    <div className="grid gap-10">
      <div className="flex flex-wrap items-end justify-between gap-3"><h1 tabIndex={-1} className="text-d font-bold">Resultado · {MODES[X.mk].name}</h1><button className="btn" onClick={onHome}>Volver al inicio</button></div>
      <section>
        <div className="text-6xl font-extrabold tabular-nums">{t}</div>
        <p className="text-mut">Puntaje total estimado (escala 310 - 677)</p>
        <p className="mt-2">{t >= 450 ? <b className="text-ok">Superaste la meta de 450. Repite el examen en otro momento para confirmar que no fue suerte.</b>
          : <>Te faltan <b>{450 - t}</b> puntos para 450. Revisa abajo las preguntas falladas: la explicación dice exactamente dónde estaba la respuesta.</>}</p>
        <div className="grid gap-3 sm:grid-cols-3 my-4">
          {([["L", r.L, "Listening (31-68)", X.Lqs.length], ["SW", r.S, "Structure y Written Expr. (31-68)", X.SW.length], ["R", r.R, "Reading (31-67)", X.R.length]] as const).map(([k, s, name, n]) => (
            <div key={k} className="rounded-xl bg-soft p-4 tabular-nums"><b className="text-3xl tabular-nums" style={{color: `var(--color-sec-${k})`}}>{s}</b><div className="text-sm text-mut">{name} · {r.c[k]}/{n}</div></div>))}
        </div>
        <ScoreTable ns={{L: X.Lqs.length, SW: X.SW.length, R: X.R.length}} got={r.c} />
        <p>Tu sección más débil: <b>{weakest[0]}</b>. Practícala con dificultad Difícil.</p>
        <p className="text-sm text-mut mt-2">El puntaje es una estimación aproximada. ETS convierte los aciertos con tablas propias que cambian en cada versión del examen; usa este número para ver tu avance, no como resultado oficial.</p>
      </section>
      <section>
        <h2 className="text-q font-bold mb-3">Revisión con el profesor</h2>
        <div className="flex gap-2 mb-3"><button className="btn aria-pressed:bg-ink aria-pressed:text-bg aria-pressed:border-ink" aria-pressed={onlyBad} onClick={() => setOnlyBad(true)}>Solo errores</button><button className="btn aria-pressed:bg-ink aria-pressed:text-bg aria-pressed:border-ink" aria-pressed={!onlyBad} onClick={() => setOnlyBad(false)}>Todas</button></div>
        {items.map(({sec, q, n, label, lines, text}) => {
          const a = ans[sec][q.key], ok = a === q.ans;
          if (onlyBad && ok) return null;
          const opts = "sentence" in q ? segments(q.sentence) : q.options;
          return (
            <div key={q.key} className="border-t border-line py-4 grid gap-1.5">
              <div className="text-sm text-mut">{label} {n} <b className={`ml-1 ${ok ? "text-ok" : "text-bad"}`}>{ok ? "✓ Correcta" : a == null ? "○ Sin contestar" : "✗ Incorrecta"}</b></div>
              <p className="font-serif text-lg">{"sentence" in q ? <Sentence text={q.sentence} plain /> : q.prompt}</p>
              {lines && <div className="text-[0.9375rem] font-serif">{lines.map((l, i) => <div key={i}><b className="font-sans text-mut text-[0.8125rem] mr-1">{SPEAKER[l.speaker]}:</b>{l.text}</div>)}</div>}
              {text && <div className="text-sm text-mut">Texto: {text}</div>}
              <div>Tu respuesta: <b>{a == null ? "—" : `${L4[a]}. ${opts[a]}`}</b> · Correcta: <b>{L4[q.ans]}. {opts[q.ans]}</b>{"fix" in q && ` → ${q.fix}`}</div>
              <div className={`border-l-[3px] pl-4 py-0.5 ${ok ? "border-ok" : "border-bad"}`}><b>Profesor:</b> <Rich text={q.why} /></div>
            </div>);
        })}
      </section>
    </div>);
}
