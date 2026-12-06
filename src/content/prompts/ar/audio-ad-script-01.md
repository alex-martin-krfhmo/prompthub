---
schema: 1
id: audio-ad-script-01
lang: ar
title: "نص إعلان صوتي 15 ثانية"
summary: "برومبت يكتب نص إعلان صوتي 15 ثانية ينتهي بخطوة واحدة واضحة."
category: audio
useCase: voiceover
tools: [elevenlabs, chatgpt]
dialect: egyptian
variables:
  - { name: product, label: "المنتج", example: "تطبيق توصيل", required: true }
  - { name: action, label: "الخطوة", example: "حمّل التطبيق", required: true }
tags: ["إعلان", "صوت", "راديو", "نص"]
image: /examples/audio-ad-script-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في نص ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب نص إعلان صوتي 15 ثانية لمنتج {{product}} ينتهي بـ{{action}}.

## السياق
- الاستخدام: إعلان راديو أو بودكاست.
- الطول: 40 كلمة.

## القواعد
- خطوة واحدة فقط.
- بلا مبالغة في الوعد.
- بلا سعر في النص.

## شكل المخرج
نص 40 كلمة + توقيت تقريبي.

## معيار الجودة
لو النص فيه أكثر من خطوة، احذف كل الخطوات إلا واحدة.
