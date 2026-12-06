---
schema: 1
id: img-thumbnail-youtube-01
lang: ar
title: "ثامبنيل يوتيوب عالي التباين"
summary: "برومبت يبني ثامبنيل بوجه واضح ونص عربي قصير عالي التباين يُقرأ على الموبايل من نظرة واحدة."
category: image
useCase: thumbnail
tools: [gemini, chatgpt]
dialect: egyptian
variables:
  - { name: topic, label: "الموضوع", example: "شرح أداة", required: true }
  - { name: text, label: "النص", example: "أسهل طريقة", required: true }
tags: ["ثامبنيل", "يوتيوب", "تباين", "مصغرات", "thumbnail"]
image: /examples/img-thumbnail-youtube-01.jpg
tested: false
updated: 2026-12-06
rank: 13
featured: false
---
## الدور
أنت مساعد متخصص في ثامبنيل ويعمل بمعايير مهنية واضحة.

## المهمة
صمّم ثامبنيل لفيديو عن {{topic}}، وعليه النص العربي «{{text}}».

## السياق
- الاستخدام: مصغرة فيديو على يوتيوب.
- المقاس النهائي: 16:9.

## القواعد
- النص لا يزيد عن ثلاث كلمات.
- تباين عالٍ بين النص والخلفية.
- بلا وجوه مشوهة.

## شكل المخرج
صورة 16:9، النص في الثلث الأيمن، عنصر بصري واضح في الثلث الأيسر.

## معيار الجودة
صوّر المصغرة على الموبايل بحجم صغير؛ لو النص مش مقروء، كبّره وقلّل الكلمات.
