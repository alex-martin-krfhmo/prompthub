---
schema: 1
id: text-rewrite-01
lang: ar
title: "إعادة صياغة بنبرة أبسط"
summary: "برومبت يعيد صياغة نص بنبرة أبسط مع الحفاظ على المعنى والأرقام كما هي."
category: text
useCase: rewrite
tools: [chatgpt, gemini]
dialect: egyptian
variables:
  - { name: text, label: "النص", example: "النص الأصلي", required: true }
  - { name: audience, label: "الجمهور", example: "مبتدئ", required: true }
tags: ["إعادة صياغة", "تبسيط", "نبرة", "نص"]
image: /examples/text-rewrite-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في إعادة ويعمل بمعايير مهنية واضحة.

## المهمة
أعد صياغة النص التالي لجمهور {{audience}}: {{text}}

## السياق
- الاستخدام: شرح منتج لغير المتخصصين.
- الأسلوب: جمل قصيرة.

## القواعد
- لا تحذف رقمًا.
- لا تضف معلومة جديدة.
- بلا مصطلحات بلا شرح.

## شكل المخرج
نص واحد متصل، بنفس طول الأصل تقريبًا.

## معيار الجودة
لو زاد الطول 20%، احذف الصفات لا المعلومات.
