import { test } from "node:test";
import assert from "node:assert/strict";
import { createTracker, swipe } from "../js/gestures.js";

// Kafti 100px bo'lgan soxta qo'l.
const hand = (x) => Array.from({ length: 21 }, (_, i) => ({ x, y: i === 0 ? 400 : 300 }));

function run(xs) {
  const track = createTracker();
  let events = 0;
  xs.forEach((x, i) => {
    for (const h of track([hand(x)], i * 33)) if (swipe.detect(h, i * 33)) events++;
  });
  return events;
}

test("sekin harakat hisoblanmaydi", () => {
  assert.equal(run([100, 105, 110, 115, 120, 125]), 0);
});

test("bitta uzun siltash bir marta hisoblanadi", () => {
  assert.equal(run([100, 160, 220, 280, 340, 400]), 1);
});

test("to'xtab qayta siltasa ikki marta hisoblanadi", () => {
  assert.equal(run([100, 200, 300, ...Array(10).fill(300), 200, 100]), 2);
});

test("uzoqdagi qo'l sakrashi tezlik deb olinmaydi", () => {
  assert.equal(run([100, 900]), 0);
});

test("past FPS'da tez siltash ham hisoblanadi", () => {
  const track = createTracker();
  let events = 0;
  [100, 550, 1000].forEach((x, i) => {
    for (const h of track([hand(x)], i * 100)) if (swipe.detect(h, i * 100)) events++;
  });
  assert.equal(events, 1);
});

test("siltash paytida qo'l bir-ikki kadr yo'qolsa ham hisoblanadi", () => {
  const track = createTracker();
  let events = 0;
  [[hand(100)], [], [], [hand(600)]].forEach((frame, i) => {
    for (const h of track(frame, i * 50)) if (swipe.detect(h, i * 50)) events++;
  });
  assert.equal(events, 1);
});
