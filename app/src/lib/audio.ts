// Audio: clips pregenerados con Kokoro (tools/gen-audio.mjs). Si falta un clip o no carga,
// usa la voz del navegador. Mismo hash y manifiesto que la versión actual.
import "../../../audio/manifest.js"; // define window.AUDIO

export type Line = {speaker: string; text: string};

declare global {
  interface Window { AUDIO?: {v: Record<string, string>; h: Set<string>} }
}

const ah = (s: string) => {let a = 0x811c9dc5, b = 0x9e3779b9; for (const c of s) {const k = c.codePointAt(0)!; a = Math.imul(a ^ k, 16777619); b = Math.imul(b ^ k, 0x5bd1e995); b ^= b >>> 15} return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0")};
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

// el narrador dice "Question N." y la pregunta como dos clips
function clips(lines: Line[]) {
  const A = window.AUDIO; if (!A) return null;
  const out: string[] = [];
  for (const {speaker, text} of lines) {
    const m = speaker === "N" && text.match(/^(Question \d+\.) (.+)$/);
    for (const t of m ? [m[1], m[2]] : [text]) {
      const h = ah((A.v[speaker] || A.v.N) + "|" + t);
      if (!A.h.has(h)) return null;
      out.push(h);
    }
  }
  return out;
}

let token = 0, current: HTMLAudioElement | null = null;
const hasTTS = typeof window !== "undefined" && "speechSynthesis" in window;

export function stop() {
  token++;
  current?.pause(); current = null;
  if (hasTTS) speechSynthesis.cancel();
}

// speed: 1 = velocidad natural de la voz grabada. Termina al acabar o al llamar stop().
export async function play(lines: Line[], speed = 1): Promise<void> {
  stop();
  const t = token, list = clips(lines);
  if (!list) return tts(lines, speed, t);
  for (let i = 0; i < list.length; i++) {
    if (t !== token) return;
    const a = current = new Audio(`../audio/${list[i]}.m4a`);
    a.playbackRate = speed;
    const ok = await new Promise<boolean>(res => { a.onended = () => res(true); a.onerror = () => res(false); a.play().catch(() => res(false)) });
    if (t !== token) return;
    if (!ok) return tts(lines, speed, t);
    if (i < list.length - 1) await wait(350);
  }
  current = null;
}

function tts(lines: Line[], speed: number, t: number): Promise<void> {
  if (!hasTTS || t !== token) return Promise.resolve();
  const voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  const pick = (re: RegExp, skip?: SpeechSynthesisVoice) => voices.find(v => re.test(v.name) && v !== skip && /en[-_]US/i.test(v.lang)) || voices.find(v => re.test(v.name) && v !== skip);
  const m = pick(/(alex|daniel|fred|aaron|arthur|david|guy|tom|oliver|rishi|george|ryan|male)/i);
  const f = pick(/(samantha|karen|moira|tessa|zira|aria|victoria|allison|ava|susan|serena|jenny|libby|kate|female)/i);
  const n = pick(/(samantha|karen|moira|tessa|zira|aria|victoria|allison|ava|susan|serena|jenny|libby|kate|female)/i, f) || f || voices[0];
  return new Promise(res => {
    lines.forEach(({speaker, text}, i) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9 * speed;
      const v = speaker === "W" ? f : speaker === "N" ? n : m;
      if (v) u.voice = v;
      u.pitch = speaker === "W" ? 1.15 : speaker === "N" ? 1 : 0.85;
      if (i === lines.length - 1) { u.onend = () => res(); u.onerror = () => res() }
      speechSynthesis.speak(u);
    });
  });
}
