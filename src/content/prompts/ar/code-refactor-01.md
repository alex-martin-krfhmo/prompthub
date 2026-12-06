---
schema: 1
id: code-refactor-01
lang: ar
title: "تحسين دالة طويلة بلا تغيير سلوكها"
summary: "برومبت يعيد كتابة دالة طويلة في دوال أصغر بنفس السلوك، مع قائمة تغييرات."
category: code
useCase: refactor
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: code, label: "الكود", example: "الدالة", required: true }
  - { name: lang, label: "اللغة", example: "TypeScript", required: false }
tags: ["كود", "تحسين", "ريفاكتور", "دالة"]
image: /examples/code-refactor-01.jpg
tested: false
updated: 2026-12-06
rank: 9
featured: false
---
## الدور
أنت مساعد متخصص في تحسين ويعمل بمعايير مهنية واضحة.

## المهمة
أعد كتابة الكود التالي بلغة {{lang}} في دوال أصغر بنفس السلوك: {{code}}

## السياق
- الاستخدام: تنظيف كود قديم.
- القيد: لا تغيير في المخرجات.

## القواعد
- لا تغيّر أسماء الدوال العامة.
- لا تضف مكتبات.
- اذكر كل تغيير.

## شكل المخرج
كود جديد + قائمة تغييرات + ما يجب اختباره.

## معيار الجودة
لو لم تستطع الحفاظ على السلوك، توقف واشرح السبب.
