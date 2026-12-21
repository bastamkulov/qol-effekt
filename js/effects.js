import { WORDS, COLORS, LAZGI } from "./config.js";

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function createEffects() {
  let pops = [];
  let hits = [];
  let lazgiUntil = 0;

  return {
    hit(x, y, now) {
      pops.push({ x, y, born: now, word: pick(WORDS), color: pick(COLORS), angle: (Math.random() - 0.5) * 0.5 });
      hits = hits.filter((t) => now - t < LAZGI.window);
      hits.push(now);
      if (hits.length >= LAZGI.hits) {
        lazgiUntil = now + LAZGI.duration;
        hits = [];
      }
    },
    draw(ctx, now) {
      const { width, height } = ctx.canvas;
      if (now < lazgiUntil) {
        const color = COLORS[Math.floor(now / 120) % COLORS.length];
        ctx.save();
        ctx.lineWidth = 36;
        ctx.strokeStyle = color;
        ctx.strokeRect(0, 0, width, height);
        ctx.font = "900 110px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = color;
        ctx.fillText("LAZGI!", width / 2, height * 0.22);
        ctx.restore();
      }
      pops = pops.filter((p) => now - p.born < 900);
      for (const p of pops) {
        const t = (now - p.born) / 900;
        ctx.save();
        ctx.translate(p.x, p.y - t * 140);
        ctx.rotate(p.angle);
        ctx.scale(1 + t * 0.4, 1 + t * 0.4);
        ctx.globalAlpha = 1 - t * t;
        ctx.font = "900 72px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.lineWidth = 10;
        ctx.strokeStyle = "#000";
        ctx.strokeText(p.word, 0, 0);
        ctx.fillStyle = p.color;
        ctx.fillText(p.word, 0, 0);
        ctx.restore();
      }
    },
  };
}
