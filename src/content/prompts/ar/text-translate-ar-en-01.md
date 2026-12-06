---
schema: 1
id: text-translate-ar-en-01
lang: ar
title: "ترجمة عربية إلى إنجليزية بلا ركاكة"
summary: "برومبت يترجم نصًا عربيًا إلى إنجليزية طبيعية، مع الحفاظ على المصطلحات والأرقام."
category: text
useCase: translation
tools: [chatgpt, gemini]
dialect: msa
variables:
  - { name: text, label: "النص", example: "النص العربي", required: true }
  - { name: tone, label: "النبرة", example: "رسمية", required: false }
tags: ["ترجمة", "إنجليزي", "نص", "لغة"]
image: /examples/text-translate-ar-en-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في ترجمة ويعمل بمعايير مهنية واضحة.

## المهمة
ترجم النص التالي إلى إنجليزية بنبرة {{tone}}: {{text}}

## السياق
- الاستخدام: مراسلات عمل.
- القارئ: ناطق أصلي.

## القواعد
- بلا ترجمة حرفية.
- احتفظ بالأرقام كما هي.
- لا تترجم أسماء المنتجات.

## شكل المخرج
نص إنجليزي واحد، بنفس ترتيب الأفكار.

## معيار الجودة
لو خرجت جملة طويلة، قسّمها إلى جملتين.
