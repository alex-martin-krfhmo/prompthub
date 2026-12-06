---
schema: 1
id: video-talking-head-01
lang: ar
title: "لقطة تحدث مباشرة للكاميرا"
summary: "برومبت ينتج لقطة لشخص يتحدث للكاميرا بحركة شفاه متزامنة مع نص عربي قصير."
category: video
useCase: cinematic
tools: [veo, elevenlabs]
dialect: egyptian
variables:
  - { name: line, label: "الجملة", example: "الحساب ده بيشتغل لوحده", required: true }
tags: ["تحدث", "ليب سينك", "فيديو", "avatar"]
image: /examples/video-talking-head-01.jpg
tested: false
updated: 2026-12-06
rank: 11
featured: false
---
## الدور
أنت مساعد متخصص في لقطة ويعمل بمعايير مهنية واضحة.

## المهمة
أنشئ لقطة لشخص يتحدث للكاميرا ويقول بالعربية: «{{line}}».

## السياق
- الاستخدام: مقدمة فيديو قصير.
- الخلفية: لون واحد مسطح.

## القواعد
- تزامن شفاه دقيق.
- بلا حركة كاميرا سريعة.
- بلا نص على الشاشة.

## شكل المخرج
فيديو 9:16، 8 ثوانٍ، لقطة متوسطة.

## معيار الجودة
لو التزامن ضعيف، قصّر الجملة وأعد التوليد.
