import { CUSTOM_SOUND } from "./config.js";

let audio = null;
let custom = null;

// Tugma bosilganda chaqiriladi: brauzer ovozga faqat shundan keyin ruxsat beradi.
export async function initSound() {
  audio = new AudioContext();
  if (!CUSTOM_SOUND) return;
  try {
    const res = await fetch(CUSTOM_SOUND);
    if (!res.ok) throw new Error(res.status);
    custom = await audio.decodeAudioData(await res.arrayBuffer());
  } catch (e) {
    console.warn("Ovoz fayli ochilmadi, doira ovozi ishlatiladi:", e);
  }
}

export function playHit() {
  if (!audio) return;
  const t = audio.currentTime;
  if (custom) {
    const src = audio.createBufferSource();
    src.buffer = custom;
    src.connect(audio.destination);
    src.start(t);
    return;
  }
  // Doiraga o'xshash zarb: tez pasayuvchi past ton.
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.setValueAtTime(190, t);
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.18);
  gain.gain.setValueAtTime(0.8, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + 0.26);
}
