// Hamma sozlamalar shu yerda: so'zlar, ranglar, sezgirlik.
export const WORDS = ["OPA!", "VAY-VAY!", "ZO'R!", "OFARIN!", "YASHA!"];
export const COLORS = ["#2ee6a6", "#ff5d73", "#ffc43d", "#b78bff", "#4cc9ff"];

// Tezlik "kaft uzunligi / soniya" da o'lchanadi, shuning uchun kameragacha masofaga bog'liq emas.
export const SWIPE = {
  fire: 6,       // shundan tez bo'lsa — siltash
  rearm: 3,      // shundan sekinlashmaguncha qayta hisoblanmaydi
  cooldown: 180, // ms
};

// Lazgi rejimi: qisqa vaqtda ko'p siltash.
export const LAZGI = { hits: 6, window: 3000, duration: 2500 };

// O'z ovozingiz: faylni masalan "sounds/hit.mp3" qilib qo'yib, yo'lini shu yerga yozing.
export const CUSTOM_SOUND = null;
