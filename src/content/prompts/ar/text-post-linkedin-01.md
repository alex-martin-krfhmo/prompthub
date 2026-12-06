---
schema: 1
id: text-post-linkedin-01
lang: ar
title: "بوست لينكدإن من تجربة واحدة"
summary: "برومبت يكتب بوست لينكدإن من تجربة واحدة: موقف، درس، وسؤال للقراء."
category: text
useCase: social-post
tools: [chatgpt, gemini]
dialect: msa
variables:
  - { name: story, label: "الموقف", example: "رفضت مشروعًا", required: true }
  - { name: lesson, label: "الدرس", example: "السعر مش المشكلة", required: true }
tags: ["لينكدإن", "بوست", "تجربة", "محتوى"]
image: /examples/text-post-linkedin-01.jpg
tested: false
updated: 2026-12-06
rank: 12
featured: false
---
## الدور
أنت مساعد متخصص في بوست ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب بوست لينكدإن عن موقف {{story}} والدرس {{lesson}}.

## السياق
- الاستخدام: نشر شخصي.
- الطول: 120 كلمة.

## القواعد
- بلا هاشتاجات أكثر من ثلاثة.
- بلا وعظ.
- سطر أول قصير.

## شكل المخرج
120 كلمة + سؤال واحد في الآخر.

## معيار الجودة
لو السطر الأول طويل، قصّره لأربع كلمات.
