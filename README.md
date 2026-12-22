# Qo'l Effekt

Kamera oldida qo'lingizni siltang: ekranga "HUSS" otilib chiqadi va ovoz chalinadi.

Qo'lni kuzatish [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) orqali brauzerning o'zida ishlaydi, video hech qayerga yuborilmaydi.

## Ishga tushirish

```
python -m http.server 8000
```

So'ng `http://localhost:8000` ni oching. Internet kerak (model CDN'dan yuklanadi).

## Sozlash

So'zlar, ranglar, sezgirlik va ovoz: `js/config.js`. O'z ovozingizni `sounds/huss.mp3` qilib qo'ying (bu papka GitHub'ga yuklanmaydi).

## Yangi harakat qo'shish

`js/gestures.js` dagi `GESTURES` ro'yxatiga `{ id, detect(hand, now) }` qo'shing. `hand.points` — qo'lning 21 ta nuqtasi.

## Test

```
node --test
```
