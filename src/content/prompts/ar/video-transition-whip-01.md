---
schema: 1
id: video-transition-whip-01
lang: ar
title: "انتقال سريع بحركة كاميرا"
summary: "برومبت ينتج انتقالًا بين مشهدين بحركة كاميرا سريعة تُخفي القطع."
category: video
useCase: cinematic
tools: [veo, sora]
dialect: msa
variables:
  - { name: from_scene, label: "المشهد الأول", example: "غرفة مكتب", required: true }
  - { name: to_scene, label: "المشهد الثاني", example: "شارع", required: true }
tags: ["انتقال", "مونتاج", "كاميرا", "فيديو"]
image: /examples/video-transition-whip-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في انتقال ويعمل بمعايير مهنية واضحة.

## المهمة
أنشئ انتقالًا بين {{from_scene}} و{{to_scene}} بحركة كاميرا سريعة.

## السياق
- الاستخدام: فاصل بين مشهدين في ريل.
- المدة: 3 ثوانٍ.

## القواعد
- الحركة في اتجاه واحد.
- بلا تعتيم أسود.
- بلا قطع مرئي.

## شكل المخرج
فيديو 16:9، 3 ثوانٍ، حركة أفقية سريعة.

## معيار الجودة
لو القطع ظاهر، زد سرعة الحركة قليلًا.
