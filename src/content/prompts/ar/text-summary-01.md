---
schema: 1
id: text-summary-01
lang: ar
title: "تلخيص نص طويل في خمس نقاط"
summary: "برومبت يلخص أي نص طويل في خمس نقاط بلا رأي شخصي وبلا تكرار."
category: text
useCase: summary
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: text, label: "النص", example: "النص المراد تلخيصه", required: true }
tags: ["ملخص", "تلخيص", "قراءة", "نص"]
image: /examples/text-summary-01.jpg
tested: false
updated: 2026-12-06
rank: 8
featured: false
---
## الدور
أنت مساعد متخصص في تلخيص ويعمل بمعايير مهنية واضحة.

## المهمة
لخّص النص التالي في خمس نقاط: {{text}}

## السياق
- الاستخدام: قراءة سريعة قبل اجتماع.
- الجمهور: شخص مشغول.

## القواعد
- خمس نقاط بالضبط.
- بلا رأي أو تقييم.
- بلا اقتباس حرفي.

## شكل المخرج
قائمة مرقمة، كل نقطة سطر واحد.

## معيار الجودة
لو النقاط تكررت، ادمج المتشابه واحذف الأقل أهمية.
