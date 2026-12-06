---
schema: 1
id: mkt-seo-title-01
lang: ar
title: "عنوان ووصف لمقال عربي"
summary: "برومبت يكتب عنوانًا ووصفًا لمقال عربي بحيث يظهر كاملًا في نتائج البحث."
category: marketing
useCase: seo
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: topic, label: "الموضوع", example: "اختيار أداة ذكاء اصطناعي", required: true }
  - { name: keyword, label: "الكلمة", example: "أدوات الذكاء الاصطناعي", required: true }
tags: ["سيو", "عنوان", "وصف", "بحث"]
image: /examples/mkt-seo-title-01.jpg
tested: false
updated: 2026-12-06
rank: 19
featured: false
---
## الدور
أنت مساعد متخصص في عنوان ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب عنوانًا ووصفًا لمقال عن {{topic}} يستهدف كلمة {{keyword}}.

## السياق
- الاستخدام: صفحة مقال.
- الحدود: عنوان 60 حرفًا، وصف 155 حرفًا.

## القواعد
- الكلمة في أول العنوان.
- بلا حشو كلمات.
- بلا مبالغة.

## شكل المخرج
عنوان واحد + وصف واحد + عنوان بديل.

## معيار الجودة
لو العنوان تجاوز 60 حرفًا، احذف الكلمات الوصفية لا الكلمة المستهدفة.
