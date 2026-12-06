---
schema: 1
id: mkt-launch-plan-01
lang: ar
title: "خطة إطلاق أسبوع لمنتج جديد"
summary: "برومبت يبني خطة إطلاق أسبوع: يوم بيوم، قناة، ورسالة واحدة لكل يوم."
category: marketing
useCase: ad-copy
tools: [gemini, chatgpt]
dialect: egyptian
variables:
  - { name: product, label: "المنتج", example: "مكتبة برومبتات", required: true }
tags: ["إطلاق", "خطة", "تسويق", "منتج"]
image: /examples/mkt-launch-plan-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في خطة ويعمل بمعايير مهنية واضحة.

## المهمة
ابنِ خطة إطلاق أسبوع لمنتج {{product}}.

## السياق
- الاستخدام: إطلاق نسخة أولى.
- القناة: ما تملكه فقط.

## القواعد
- يوم واحد لكل قناة.
- رسالة واحدة لكل يوم.
- بلا ميزانية مدفوعة.

## شكل المخرج
جدول سبعة أيام: اليوم، القناة، الرسالة، المخرج.

## معيار الجودة
لو الخطة فيها قناتان في يوم واحد، احذف واحدة.
