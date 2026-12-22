import { CUSTOM_SOUND } from "./config.js";

let audio = null;
let custom = null;

// Tugma bosilganda chaqiriladi: brauzer ovozga faqat shundan keyin ruxsat beradi.
export async function initSound() {
  audio = new AudioContext();
  audio.resume();
  if (!CUSTOM_SOUND) return;
  try {
    const res = await fetch(CUSTOM_SOUND);
    if (!res.ok) throw new Error(res.status);
    custom = await audio.decodeAudioData(await res.arrayBuffer());
  } catch (e) {
    console.warn("Ovoz fayli ochilmadi, sintez ovozi ishlatiladi:", e);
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
  // "Hss": filtrlangan qisqa shovqin.
  const length = Math.floor(audio.sampleRate * 0.28);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const src = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  src.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = 3500;
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.exponentialRampToValueAtTime(0.5, t + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
  src.connect(filter).connect(gain).connect(audio.destination);
  src.start(t);
}
