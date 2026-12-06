---
schema: 1
id: code-sql-01
lang: ar
title: "استعلام SQL لتقرير شهري"
summary: "برومبت يكتب استعلام SQL لتقرير شهري مع شرح كل جزء."
category: code
useCase: sql
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: schema, label: "الجداول", example: "الطلبات والعملاء", required: true }
  - { name: metric, label: "المطلوب", example: "إجمالي المبيعات", required: true }
tags: ["sql", "قاعدة بيانات", "تقرير", "كود"]
image: /examples/code-sql-01.jpg
tested: false
updated: 2026-12-06
rank: 14
featured: false
---
## الدور
أنت مساعد متخصص في استعلام ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب استعلام SQL يحسب {{metric}} من الجداول التالية: {{schema}}

## السياق
- الاستخدام: تقرير شهري.
- القاعدة: قراءة فقط بلا تعديل.

## القواعد
- بلا SELECT *.
- استخدم JOIN صريحًا.
- اذكر افتراضاتك.

## شكل المخرج
استعلام واحد + شرح سطر بسطر.

## معيار الجودة
لو الاستعلام احتاج جدولًا غير موجود، قل ذلك بدل افتراضه.
