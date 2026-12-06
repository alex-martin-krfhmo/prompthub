---
schema: 1
id: audio-voiceover-warm-01
lang: ar
title: "تعليق صوتي دافئ لريل 20 ثانية"
summary: "برومبت يكتب نص تعليق صوتي عربي بإيقاع هادئ يناسب 20 ثانية مع وقفات محددة."
category: audio
useCase: voiceover
tools: [elevenlabs, chatgpt]
dialect: egyptian
variables:
  - { name: topic, label: "الموضوع", example: "تنظيم المهام", required: true }
tags: ["تعليق صوتي", "فويس", "ريل", "صوت"]
image: /examples/audio-voiceover-warm-01.jpg
tested: false
updated: 2026-12-06
rank: 6
featured: true
---
## الدور
أنت مساعد متخصص في تعليق ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب نص تعليق صوتي عن {{topic}} مدته 20 ثانية بإيقاع هادئ.

## السياق
- الاستخدام: ريل تعليمي.
- الصوت: هادئ لا حماسي.

## القواعد
- 55 كلمة كحد أقصى.
- وقفة واحدة بعد الجملة الثانية.
- بلا أرقام طويلة.

## شكل المخرج
نص + علامات وقفة [وقفة].

## معيار الجودة
لو النص أطول من 20 ثانية بالقراءة، احذف جملة كاملة.
