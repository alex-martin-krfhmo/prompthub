---
schema: 1
id: code-test-01
lang: ar
title: "اختبارات وحدة لحالة حدية"
summary: "برومبت يكتب اختبارات وحدة تغطي الحالات الحدية لدالة، بلا اختبارات زائدة."
category: code
useCase: test
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: code, label: "الكود", example: "الدالة", required: true }
  - { name: framework, label: "الإطار", example: "Vitest", required: false }
tags: ["كود", "اختبار", "تست", "unit"]
image: /examples/code-test-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في اختبارات ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب اختبارات وحدة للكود التالي بإطار {{framework}}: {{code}}

## السياق
- الاستخدام: قبل دمج التغيير.
- المطلوب: حالات حدية لا حالات سعيدة فقط.

## القواعد
- اختبار واحد لكل حالة.
- أسماء وصفية.
- بلا شبكة أو ملفات حقيقية.

## شكل المخرج
ملف اختبار كامل قابل للتشغيل.

## معيار الجودة
لو اختبار بلا تأكيد واضح، أضف expect واحدًا على الأقل.
