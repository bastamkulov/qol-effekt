// Har bir harakat: { id, detect(hand, now) -> hodisa yoki null }.
// Yangi harakat (keyinchalik o'qitilganlari ham) shu ro'yxatga qo'shiladi.
import { SWIPE } from "./config.js";

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export const swipe = {
  id: "swipe",
  detect(hand, now) {
    const s = hand.state;
    if (hand.speed < SWIPE.rearm) s.fired = false;
    if (s.fired || hand.speed < SWIPE.fire || now - (s.at ?? -Infinity) < SWIPE.cooldown) return null;
    s.fired = true;
    s.at = now;
    return { type: "swipe", x: hand.x, y: hand.y };
  },
};

export const GESTURES = [swipe];

const MEMORY_MS = 300;

// Kadrlar orasida qo'llarni bir-biriga bog'laydi va tezligini hisoblaydi.
// `detections` — har bir qo'l uchun 21 ta nuqta (piksel koordinatalarida).
export function createTracker() {
  let memory = [];
  return function update(detections, now) {
    // Tez yoki yonbosh qo'l bir necha kadr ko'rinmay qolishi mumkin, shuning uchun uni biroz eslab turamiz.
    const free = memory.filter((h) => now - h.time < MEMORY_MS);
    const hands = detections.map((points) => {
      const { x, y } = points[9]; // kaft markazi
      const size = Math.max(dist(points[0], points[9]), 1);
      let prev = null;
      for (const h of free) {
        if (dist(h, { x, y }) < size * 6 && (!prev || dist(h, { x, y }) < dist(prev, { x, y }))) prev = h;
      }
      let speed = 0;
      if (prev) {
        free.splice(free.indexOf(prev), 1);
        const dt = Math.max((now - prev.time) / 1000, 0.001);
        const raw = dist(prev, { x, y }) / size / dt;
        speed = prev.speed * 0.2 + raw * 0.8; // titrashni yumshatish
      }
      return { x, y, size, speed, points, time: now, state: prev?.state ?? {} };
    });
    memory = [...hands, ...free];
    return hands;
  };
}
