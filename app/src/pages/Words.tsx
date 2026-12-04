// Mis palabras: buscar en el diccionario, repasar las guardadas como tarjetas y ver la lista.
import {useEffect, useRef, useState, type ReactNode} from "react";
import {VOCAB, POS, lookup, show, reviewed, speak, canSpeak} from "../lib/vocab";
import {loadWords, saveWords, type SavedWord} from "../lib/store";

const HEADS = Object.keys(VOCAB);

// El ejemplo con la palabra en negrita (busca la forma que aparece: went para go)
function Example({ctx, word}: {ctx: string; word: string}) {
  const forms = [word, ...(VOCAB[word].f ?? [])].sort((a, b) => b.length - a.length).map(f => f.replace(/[.]/g, "\\."));
  const parts = ctx.split(new RegExp(`\\b(${forms.join("|")})\\b`, "i"));
  return <>{parts.map((p, i): ReactNode => i % 2 ? <b key={i}>{p}</b> : p)}</>;
}

export default function Words() {
  const [saved, setSaved] = useState(loadWords);
  const [query, setQuery] = useState("");
  const [queue, setQueue] = useState<string[] | null>(null); // palabras del repaso en curso
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);
  const cardRef = useRef<HTMLHeadingElement>(null);

  const put = (fn: (n: Record<string, SavedWord>) => void) => setSaved(s => { const n = {...s}; fn(n); saveWords(n); return n });
  const toggle = (w: string) => put(n => { if (n[w]) delete n[w]; else n[w] = {ctx: "", box: 1, due: Date.now()} });
  const due = Object.keys(saved).filter(w => saved[w].due <= Date.now() && VOCAB[w]);
  const list = Object.keys(saved).filter(w => VOCAB[w]).sort();

  const q = query.trim().toLowerCase();
  const found = !q ? [] : [...new Set([lookup(q), ...HEADS.filter(w => w.startsWith(q))].filter((w): w is string => !!w))].slice(0, 8);

  const cur = queue?.[0];
  useEffect(() => { if (queue) cardRef.current?.focus() }, [cur, !!queue]);
  function answer(knew: boolean) {
    put(n => { n[cur!] = reviewed(n[cur!], knew) });
    setDone(d => d + 1); setShown(false);
    setQueue(qs => knew ? qs!.slice(1) : [...qs!.slice(1), cur!]); // la que no sabías vuelve al final de este repaso
  }

  if (queue) return (
    <main className="max-w-[42rem] mx-auto">
      <h1 className="sr-only">Repaso de palabras</h1>
      {!cur ? (
        <div className="py-10 grid gap-3 justify-items-start">
          <h2 ref={cardRef} tabIndex={-1} className="text-q font-bold">Repaso terminado</h2>
          <p>Repasaste {done} {done === 1 ? "tarjeta" : "tarjetas"}. Las que sabías vuelven en unos días; cada vez que aciertes, tardan más en volver.</p>
          <button className="btn-pri" onClick={() => setQueue(null)}>Volver a mis palabras</button>
        </div>
      ) : (
        <div className="grid gap-5">
          <p className="text-sm text-mut tabular-nums">Quedan {queue.length}</p>
          <div className="rounded-2xl border border-edge p-6 grid gap-3">
            <h2 ref={cardRef} tabIndex={-1} className="font-serif text-d font-semibold">{show(cur)}</h2>
            {saved[cur]?.ctx && <p className="font-serif text-lg text-mut"><Example ctx={saved[cur].ctx} word={cur} /></p>}
            {canSpeak() && <button className="btn justify-self-start" onClick={() => speak(cur)}><span aria-hidden="true">▶</span> Escuchar</button>}
            {shown && <div className="border-t border-line pt-3" role="status">
              <p className="text-sm text-mut">{POS[VOCAB[cur].p]}</p>
              <p className="text-q">{VOCAB[cur].es}</p></div>}
          </div>
          {!shown ? <button className="btn-pri justify-self-start" onClick={() => setShown(true)}>Ver significado</button> : (
            <div className="flex flex-wrap gap-3">
              <button className="btn-pri" onClick={() => answer(true)}>La sabía</button>
              <button className="btn" onClick={() => answer(false)}>No la sabía</button>
            </div>)}
          <button className="text-sm text-mut underline justify-self-start cursor-pointer" onClick={() => setQueue(null)}>Terminar el repaso</button>
        </div>)}
    </main>);

  return (
    <main className="max-w-[42rem] mx-auto grid gap-10">
      <h1 className="sr-only">Mis palabras</h1>
      <section className="grid gap-3 justify-items-start">
        <h2 className="text-q font-bold">Repasar</h2>
        {list.length === 0 ? <p className="text-mut">Todavía no guardaste palabras. En la Práctica, toca una palabra del texto y elige "Guardar en mis palabras".</p>
          : due.length === 0 ? <p className="text-mut">No tienes palabras para repasar hoy. Las que ya sabías vuelven en unos días.</p>
          : <>
            <p>Tienes {due.length} {due.length === 1 ? "palabra" : "palabras"} para repasar.</p>
            <button className="btn-pri" onClick={() => { setDone(0); setShown(false); setQueue(due) }}>Repasar {due.length === 1 ? "la palabra" : `${due.length} palabras`}</button>
          </>}
      </section>

      <section className="grid gap-3">
        <h2 className="text-q font-bold"><label htmlFor="buscar">Buscar en el diccionario</label></h2>
        <input id="buscar" type="search" autoComplete="off" spellCheck={false} lang="en" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Escribe una palabra en inglés" className="min-h-11 rounded-lg border border-edge bg-bg px-3 text-lg" />
        {q && (found.length === 0 ? <p className="text-mut">No está en el diccionario de la práctica.</p> : (
          <ul className="grid gap-2">
            {found.map(w => (
              <li key={w} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <b className="font-serif text-lg">{show(w)}</b><span className="text-sm text-mut">{POS[VOCAB[w].p]}</span>
                <span className="basis-full sm:basis-auto sm:flex-1">{VOCAB[w].es}</span>
                <button className={`btn min-h-9 text-sm ${saved[w] ? "border-acc text-acc font-bold" : ""}`} aria-pressed={!!saved[w]} onClick={() => toggle(w)}>
                  {saved[w] ? "✓ Guardada" : "Guardar"}</button>
              </li>))}
          </ul>))}
      </section>

      {list.length > 0 && (
        <section className="grid gap-3">
          <h2 className="text-q font-bold">Guardadas <span className="text-mut font-normal tabular-nums">{list.length}</span></h2>
          <ul className="grid divide-y divide-line">
            {list.map(w => (
              <li key={w} className="py-3 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 items-start">
                <p><b className="font-serif text-lg">{show(w)}</b> <span className="text-sm text-mut">{POS[VOCAB[w].p]}</span><br />{VOCAB[w].es}</p>
                <button className="btn min-h-9 text-sm" aria-label={`Quitar ${show(w)}`} onClick={() => toggle(w)}>Quitar</button>
                {saved[w].ctx && <p className="col-span-2 font-serif text-mut"><Example ctx={saved[w].ctx} word={w} /></p>}
              </li>))}
          </ul>
        </section>)}
    </main>);
}
