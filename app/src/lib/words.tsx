// Palabras que se pueden tocar, el panel con su significado y la lista de palabras clave de una pregunta.
import {useEffect, useRef, type ReactNode} from "react";
import {VOCAB, POS, WORD, lookup, show, speak, canSpeak} from "./vocab";

const TITLE = /^(Professor|Mr|Mrs|Ms|Dr)$/; // "Professor Grant": Grant es un nombre, no "beca"

// Texto en inglés con cada palabra del diccionario marcada. Solo se pueden tocar dentro de un contenedor .lookup.
export function Words({text}: {text: string}) {
  const out: ReactNode[] = [];
  let last = 0, prev = "";
  for (const m of text.matchAll(WORD)) {
    const w = TITLE.test(prev) ? undefined : lookup(m[0]);
    prev = m[0];
    if (!w) continue;
    out.push(text.slice(last, m.index), <span key={m.index} className="word" data-w={w}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

// Significado de una palabra, fijo abajo de la pantalla. No bloquea la página: se puede seguir tocando palabras.
export function WordSheet({word, form, saved, onSave, onClose}: {
  word: string; form?: string; saved: boolean; onSave: () => void; onClose: () => void;
}) {
  const e = VOCAB[word], title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const esc = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("keydown", esc); back?.focus?.() };
  }, []);
  useEffect(() => title.current?.focus(), [word]);
  const other = form && form.toLowerCase() !== word ? form : "";
  return (
    <div role="dialog" aria-labelledby="ws-title" className="fixed inset-x-0 bottom-0 z-20 px-3 pb-3 pointer-events-none">
      <div className="pointer-events-auto max-w-[42rem] mx-auto rounded-2xl border border-edge bg-bg shadow-[0_8px_32px_rgb(0_0_0/0.18)] p-4 grid gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 id="ws-title" ref={title} tabIndex={-1} className="font-serif text-q font-semibold">{other ? `${other} → ${show(word)}` : show(word)}</h2>
          <span className={`text-sm ${e.p === "error" ? "text-bad font-bold" : "text-mut"}`}>{POS[e.p]}</span>
        </div>
        <p className="text-lg">{e.es}</p>
        <div className="flex flex-wrap gap-2 mt-1">
          {canSpeak() && e.p !== "error" && <button className="btn" onClick={() => speak(word)}><span aria-hidden="true">▶</span> Escuchar</button>}
          <button className={`btn ${saved ? "border-acc text-acc font-bold" : ""}`} aria-pressed={saved} onClick={onSave}>
            {saved ? "✓ Guardada" : "Guardar"}</button>
          <button className="btn ml-auto" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>);
}

// Palabras clave de la pregunta con su significado a la vista; cada una abre el panel para escucharla o guardarla.
export function KeyWords({words, saved, onOpen}: {words: string[]; saved: (w: string) => boolean; onOpen: (w: string) => void}) {
  return (
    <ul className="grid gap-1">
      {words.map(w => (
        <li key={w} className="grid grid-cols-[minmax(7rem,auto)_1fr] gap-x-3 items-baseline">
          <button className="text-left font-serif text-lg font-semibold text-acc underline decoration-dotted underline-offset-4 cursor-pointer" onClick={() => onOpen(w)}>
            {show(w)}{saved(w) && <span className="sr-only"> (guardada)</span>}</button>
          <span className="text-[0.9375rem]">{saved(w) && <span aria-hidden="true" className="text-acc font-bold">✓ </span>}{VOCAB[w].es}</span>
        </li>))}
    </ul>);
}
