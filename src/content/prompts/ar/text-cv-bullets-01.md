---
schema: 1
id: text-cv-bullets-01
lang: ar
title: "نقاط سيرة ذاتية بنتائج قابلة للقياس"
summary: "برومبت يحوّل مسؤولياتك إلى نقاط سيرة ذاتية بنتائج قابلة للقياس."
category: text
useCase: rewrite
tools: [chatgpt, gemini]
dialect: msa
variables:
  - { name: role, label: "الوظيفة", example: "مسؤول تسويق", required: true }
  - { name: facts, label: "الأرقام", example: "زودت المتابعين 30%", required: true }
tags: ["سيرة ذاتية", "cv", "وظيفة", "نقاط"]
image: /examples/text-cv-bullets-01.jpg
tested: false
updated: 2026-12-06
rank: 20
featured: false
---
## الدور
أنت مساعد متخصص في نقاط ويعمل بمعايير مهنية واضحة.

## المهمة
حوّل مسؤوليات وظيفة {{role}} إلى نقاط سيرة ذاتية، وهذه أرقامي: {{facts}}

## السياق
- الاستخدام: تقديم على وظيفة.
- القاعدة: فعل + نتيجة + رقم.

## القواعد
- أربع نقاط كحد أقصى.
- بلا كلمات عامة مثل «متميز».
- لا تخترع أرقامًا.

## شكل المخرج
أربع نقاط، كل واحدة تبدأ بفعل.

## معيار الجودة
لو نقطة بلا رقم، اكتب [رقم] مكانه بدل تخمينه.
