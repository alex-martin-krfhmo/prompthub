---
schema: 1
id: img-portrait-cinematic-01
lang: ar
title: "بورتريه سينمائي بإضاءة جانبية دافئة"
summary: "برومبت ينتج بورتريه سينمائي بإضاءة جانبية دافئة وخلفية داكنة، مناسب لصور الحساب والكروت التعريفية."
category: image
useCase: portrait
tools: [gemini, chatgpt]
dialect: any
variables:
  - { name: subject, label: "الشخص", example: "رجل في الأربعين بملامح هادئة", required: true }
  - { name: light_color, label: "لون الإضاءة", example: "برتقالي دافئ", required: false }
tags: ["بورتريه", "صوره شخصيه", "سينمائي", "إضاءة", "cinematic"]
image: /examples/img-portrait-cinematic-01.jpg
tested: false
updated: 2026-12-06
rank: 1
featured: true
---
## الدور
أنت مساعد متخصص في بورتريه ويعمل بمعايير مهنية واضحة.

## المهمة
أنشئ صورة بورتريه لـ{{subject}} بإضاءة جانبية {{light_color}} وخلفية داكنة.

## السياق
- الاستخدام: صورة حساب أو كارت تعريفي.
- المزاج: هادئ وجاد، بلا ابتسامة مبالغ فيها.

## القواعد
- ملامح طبيعية بلا تنعيم زائد.
- عينان في نطاق التركيز.
- بلا نص أو علامة مائية في الصورة.

## شكل المخرج
صورة واحدة بنسبة 3:4، إضاءة من جهة واحدة، ظل ناعم على الجهة المقابلة.

## معيار الجودة
لو ظهرت ملامح بلاستيكية أو إضاءة مسطحة، أعد التوليد وأضف natural skin texture.
