// Piezas de interfaz compartidas por la práctica y el examen.
import type {ReactNode} from "react";
import {SPEAKER} from "./content";
import type {Line} from "./audio";

export const L4 = "ABCD";

// **texto** en negrita, como en las explicaciones del profesor
export function Rich({text}: {text: string}) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((t, i) => i % 2 ? <b key={i}>{t}</b> : t)}</>;
}

// Written Expression: oración con los cuatro segmentos subrayados y su letra debajo
export function Sentence({text, plain}: {text: string; plain?: boolean}) {
  const parts = text.split(/\{([A-D]):([^}]+)\}/g), out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(parts[i]);
    if (i + 2 < parts.length) out.push(
      <u key={i} className="relative underline decoration-2 underline-offset-4 decoration-mut">
        {parts[i + 2]}
        {!plain && <i className="absolute left-1/2 top-full -translate-x-1/2 mt-1 text-xs font-semibold not-italic text-acc">{parts[i + 1]}</i>}
      </u>);
  }
  return <>{out}</>;
}

export function PassageView({title, paragraphs, highlight}: {title: string; paragraphs: string[]; highlight?: number}) {
  return (
    <div className="passage lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-auto rounded-xl bg-soft p-5">
      <h3 className="font-sans text-[15px] font-semibold text-mut mb-2">{title}</h3>
      {paragraphs.map((p, i) => (
        <p key={i} className={`grid grid-cols-[22px_1fr] gap-2 my-2 ${highlight === i + 1 ? "bg-acc/10 rounded-md -mx-2 px-2 py-1" : ""}`}>
          <span className="font-sans text-[13px] font-semibold text-mut pt-1">{i + 1}</span><span>{p}</span>
        </p>))}
    </div>);
}

export function Transcript({lines, prompt}: {lines: Line[]; prompt?: string}) {
  return (
    <div className="mt-3 border-l-[3px] border-line pl-4 font-serif text-base leading-relaxed">
      {lines.map((l, i) => <div key={i}><b className="font-sans text-[13px] text-mut mr-1.5">{SPEAKER[l.speaker]}</b>{l.text}</div>)}
      {prompt && <div><b className="font-sans text-[13px] text-mut mr-1.5">Narrator</b>{prompt}</div>}
    </div>);
}
