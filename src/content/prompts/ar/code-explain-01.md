---
schema: 1
id: code-explain-01
lang: ar
title: "شرح كود غريب خطوة بخطوة"
summary: "برومبت يشرح كودًا غير مألوف خطوة بخطوة لمن سيعدّله غدًا."
category: code
useCase: refactor
tools: [gemini, chatgpt]
dialect: egyptian
variables:
  - { name: code, label: "الكود", example: "الكود", required: true }
tags: ["كود", "شرح", "تعلم", "قراءة"]
image: /examples/code-explain-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في شرح ويعمل بمعايير مهنية واضحة.

## المهمة
اشرح الكود التالي لمن سيعدّله غدًا: {{code}}

## السياق
- الاستخدام: تسليم كود لفريق.
- القارئ: يعرف اللغة لا المشروع.

## القواعد
- ابدأ بالهدف في سطر.
- اشرح كل كتلة بجملة.
- اذكر المخاطر.

## شكل المخرج
هدف + شرح مرقّم + ثلاث نقاط انتباه.

## معيار الجودة
لو الشرح أطول من الكود، اختصره للنقاط الأساسية.
