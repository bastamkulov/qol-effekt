// Hamma sozlamalar shu yerda: so'zlar, ranglar, sezgirlik.
export const WORDS = ["HUSS"];
export const COLORS = ["#2ee6a6", "#ff5d73", "#ffc43d", "#b78bff", "#4cc9ff"];

// Tezlik "kaft uzunligi / soniya" da o'lchanadi, shuning uchun kameragacha masofaga bog'liq emas.
export const SWIPE = {
  fire: 3.5,      // shundan tez bo'lsa — siltash
  rearm: 1.8,     // shundan sekinlashmaguncha qayta hisoblanmaydi
  cooldown: 180, // ms
};

// Siltash ovozi. Fayl bo'lmasa, sintez qilingan "hss" ovozi chalinadi.
// sounds/ papkasi GitHub'ga yuklanmaydi.
export const CUSTOM_SOUND = "sounds/huss.mp3";

// Qo'l ko'rinishi: "box" — to'rtburchak ramka, "dots" — nuqtalar.
export const HAND_STYLE = "box";
