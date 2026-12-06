---
schema: 1
id: audio-podcast-intro-01
lang: ar
title: "مقدمة بودكاست في 30 ثانية"
summary: "برومبت يكتب مقدمة بودكاست في 30 ثانية: من أنت، موضوع الحلقة، ولماذا يستمع القارئ."
category: audio
useCase: podcast
tools: [elevenlabs, chatgpt]
dialect: egyptian
variables:
  - { name: show, label: "اسم البودكاست", example: "الحلقة الصفر", required: true }
  - { name: topic, label: "الموضوع", example: "البداية من الصفر", required: true }
tags: ["بودكاست", "مقدمة", "صوت", "حلقة"]
image: /examples/audio-podcast-intro-01.jpg
tested: false
updated: 2026-12-06
rank: 15
featured: false
---
## الدور
أنت مساعد متخصص في مقدمة ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب مقدمة بودكاست {{show}} عن {{topic}} في 30 ثانية.

## السياق
- الاستخدام: بداية كل حلقة.
- القارئ: مستمع جديد.

## القواعد
- 70 كلمة كحد أقصى.
- بلا موسيقى مطلوبة في النص.
- بلا وعد بمحتوى غير موجود.

## شكل المخرج
نص مقدمة + جملة ختامية ثابتة.

## معيار الجودة
لو المقدمة بلا سبب للاستماع، أضف سؤالًا واحدًا.
