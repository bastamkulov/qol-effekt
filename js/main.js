import { FilesetResolver, HandLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
import { GESTURES, createTracker } from "./gestures.js";
import { createEffects } from "./effects.js";
import { initSound, playHit } from "./sound.js";
import { SWIPE, HAND_STYLE } from "./config.js";
import { drawSkeleton } from "./skeleton.js";
import { drawBox } from "./box.js";

const WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
const MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

const $ = (id) => document.getElementById(id);
const video = $("video");
const canvas = $("stage");
const ctx = canvas.getContext("2d");
const track = createTracker();
const effects = createEffects();

let landmarker = null;
let count = 0;
let best = 0;
let lastFrame = -1;
let hands = [];
let frames = 0;
let fpsSince = 0;

async function loadModel() {
  const vision = await FilesetResolver.forVisionTasks(WASM);
  const options = (delegate) => ({ baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: "VIDEO", numHands: 2, minHandDetectionConfidence: 0.3, minHandPresenceConfidence: 0.3, minTrackingConfidence: 0.3 });
  try {
    return await HandLandmarker.createFromOptions(vision, options("GPU"));
  } catch {
    return await HandLandmarker.createFromOptions(vision, options("CPU"));
  }
}

function drawHand(hand, label) {
  const color = label === "CHAP" ? "#2ee6a6" : "#b78bff";
  const unit = canvas.width / 1280;
  (HAND_STYLE === "dots" ? drawSkeleton : drawBox)(ctx, hand.points, color);

  // Yorliq qo'l ustida turadi.
  const x = Math.min(...hand.points.map((p) => p.x));
  const y = Math.min(...hand.points.map((p) => p.y)) - 24 * unit;
  ctx.font = `800 ${18 * unit}px ui-monospace, monospace`;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y - 22 * unit, ctx.measureText(label).width + 20 * unit, 30 * unit, 8 * unit);
  ctx.fill();
  ctx.fillStyle = "#0b0b12";
  ctx.fillText(label, x + 10 * unit, y);
}

function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();

  // Ko'zgu tasvir, shunda o'ng qo'l ekranda ham o'ngda turadi.
  ctx.save();
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  ctx.restore();

  if (video.currentTime !== lastFrame) {
    lastFrame = video.currentTime;
    frames++;
    if (now - fpsSince >= 1000) {
      $("fps").textContent = Math.round((frames * 1000) / (now - fpsSince));
      frames = 0;
      fpsSince = now;
    }
    const result = landmarker.detectForVideo(video, now);
    const detections = result.landmarks.map((points) =>
      points.map((p) => ({ x: (1 - p.x) * canvas.width, y: p.y * canvas.height })));
    hands = track(detections, now);

    for (const hand of hands) {
      for (const gesture of GESTURES) {
        const event = gesture.detect(hand, now);
        if (!event) continue;
        effects.hit(event.x, event.y, now);
        playHit();
        $("count").textContent = ++count;
      }
    }
    const fastest = Math.max(0, ...hands.map((h) => h.speed));
    best = Math.max(best, fastest);
    $("best").textContent = best.toFixed(1);
    $("meter").style.width = `${Math.min(fastest / (SWIPE.fire * 2), 1) * 100}%`;
  }

  for (const hand of hands) drawHand(hand, hand.x < canvas.width / 2 ? "CHAP" : "O'NG");
  effects.draw(ctx, now);
}

async function start() {
  const button = $("start");
  button.disabled = true;
  $("error").textContent = "";
  try {
    await initSound();
    video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 960 }, height: { ideal: 540 }, facingMode: "user" } });
    await video.play();
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.parentElement.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
    $("overlay").hidden = true;
    loop();
  } catch (e) {
    console.error(e);
    $("error").textContent = "Kamera ochilmadi. Brauzerda kameraga ruxsat bering va qayta urinib ko'ring.";
    button.disabled = false;
  }
}

loadModel().then((model) => {
  landmarker = model;
  $("start").disabled = false;
  $("start").textContent = "Kamerani yoqish";
  $("start").addEventListener("click", start);
}).catch((e) => {
  console.error(e);
  $("start").textContent = "Yuklanmadi";
  $("error").textContent = "Model yuklanmadi. Internetni tekshirib, sahifani yangilang.";
});
