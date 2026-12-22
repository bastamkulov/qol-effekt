// Qo'lning 21 nuqtasini va ular orasidagi chiziqlarni chizadi.
const BONES = [
  [0, 1, 2, 3, 4],        // bosh barmoq
  [0, 5, 6, 7, 8],        // ko'rsatkich
  [9, 10, 11, 12],        // o'rta
  [13, 14, 15, 16],       // nomsiz
  [0, 17, 18, 19, 20],    // jimjiloq
  [5, 9, 13, 17],         // kaft
];
const TIPS = new Set([4, 8, 12, 16, 20]);

export function drawSkeleton(ctx, points, color) {
  const unit = ctx.canvas.width / 1280;
  ctx.save();
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = color;
  ctx.beginPath();
  for (const bone of BONES) {
    bone.forEach((i, n) => ctx[n ? "lineTo" : "moveTo"](points[i].x, points[i].y));
  }
  // Neon effekti: keng xira chiziq ustidan ingichka chiziq (shadowBlur juda sekin).
  ctx.globalAlpha = 0.3;
  ctx.lineWidth = 14 * unit;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 4 * unit;
  ctx.stroke();
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, (TIPS.has(i) ? 9 : 6) * unit, 0, Math.PI * 2);
    ctx.fillStyle = TIPS.has(i) ? color : "#fff";
    ctx.fill();
  });
  ctx.restore();
}
