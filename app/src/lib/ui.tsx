// Piezas de interfaz compartidas por la práctica y el examen.
import type {ReactNode} from "react";
import {SPEAKER} from "./content";
import type {Line} from "./audio";
import {Words} from "./words";

export const L4 = "ABCD";

// Marca del profesor sobre la burbuja: círculo a mano en la correcta, tachadura en la que fallaste
function PenMark({kind}: {kind: "right" | "wrong"}) {
  return kind === "right" ? (
    <svg aria-hidden="true" viewBox="0 0 60 44" className="pen -left-3 -top-2.5 w-[calc(100%+1.5rem)] h-[calc(100%+1.25rem)]">
      <path pathLength={1} d="M36 5C19 1 3 10 4 23c1 12 15 19 30 17 15-2 23-11 21-21C53 9 42 3 25 7" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 40 28" className="pen pen-late -inset-1 w-[calc(100%+0.5rem)] h-[calc(100%+0.5rem)]">
      <path pathLength={1} d="M4 25L36 3" /></svg>);
}

// Una fila de la hoja de respuestas. result solo después de revisar; label repite en texto lo que dice la marca.
export function Option({d, sel, result, label, disabled, onPick, children}: {
  d: number; sel: boolean; result?: "right" | "wrong"; label?: string; disabled?: boolean; onPick: () => void; children: ReactNode;
}) {
  return (
    <button className={`opt ${sel && !result ? "opt-sel" : ""}`} disabled={disabled} onClick={onPick}>
      <span className={`bub ${sel ? "bub-on" : ""}`}>{L4[d]}{result && <PenMark kind={result} />}</span>
      <span className="flex flex-wrap items-center justify-between gap-x-3">{children}
        {label && <b className={`font-sans text-sm ${result === "right" ? "text-ok" : "text-bad"}`}>{label}</b>}</span>
    </button>);
}

// **texto** en negrita, como en las explicaciones del profesor
export function Rich({text}: {text: string}) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((t, i) => i % 2 ? <b key={i}>{t}</b> : t)}</>;
}

// Written Expression: oración con los cuatro segmentos subrayados y su letra debajo
export function Sentence({text, plain}: {text: string; plain?: boolean}) {
  const parts = text.split(/\{([A-D]):([^}]+)\}/g), out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(<Words key={"t" + i} text={parts[i]} />);
    if (i + 2 < parts.length) out.push(
      <u key={i} className="relative underline decoration-2 underline-offset-4 decoration-mut">
        <Words text={parts[i + 2]} />
        {!plain && <i className="absolute left-1/2 top-full -translate-x-1/2 mt-1 text-xs font-semibold not-italic text-acc">{parts[i + 1]}</i>}
      </u>);
  }
  return <>{out}</>;
}

export function PassageView({title, paragraphs, highlight}: {title: string; paragraphs: string[]; highlight?: number}) {
  return (
    <div className="passage lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-auto rounded-xl bg-soft p-5">
      <h3 className="font-sans text-[0.9375rem] font-bold text-mut mb-2">{title}</h3>
      {paragraphs.map((p, i) => (
        <p key={i} className={`grid grid-cols-[22px_1fr] gap-2 my-2 ${highlight === i + 1 ? "bg-acc/10 rounded-md -mx-2 px-2 py-1" : ""}`}>
          <span className="font-sans text-[0.8125rem] font-bold text-mut pt-1">{i + 1}</span><span><Words text={p} /></span>
        </p>))}
    </div>);
}

export function Transcript({lines, prompt}: {lines: Line[]; prompt?: string}) {
  return (
    <div className="mt-3 border-l-[3px] border-line pl-4 font-serif text-base leading-relaxed">
      {lines.map((l, i) => <div key={i}><b className="font-sans text-[0.8125rem] text-mut mr-1.5">{SPEAKER[l.speaker]}</b><Words text={l.text} /></div>)}
      {prompt && <div><b className="font-sans text-[0.8125rem] text-mut mr-1.5">Narrator</b><Words text={prompt} /></div>}
    </div>);
}
