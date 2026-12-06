---
schema: 1
id: img-product-wood-01
lang: ar
title: "صورة منتج على خلفية خشبية"
summary: "برومبت يصور منتجًا صغيرًا على خشب دافئ بإضاءة نافذة، بلا ظل قاسٍ وبلا انعكاسات على السطح."
category: image
useCase: product
tools: [chatgpt, midjourney]
dialect: msa
variables:
  - { name: product, label: "المنتج", example: "زجاجة عطر صغيرة", required: true }
  - { name: surface, label: "السطح", example: "خشب بلوط فاتح", required: false }
tags: ["منتج", "برودكت", "تصوير", "خشب", "product"]
image: /examples/img-product-wood-01.jpg
tested: false
updated: 2026-12-06
rank: 7
featured: false
---
## الدور
أنت مساعد متخصص في صورة ويعمل بمعايير مهنية واضحة.

## المهمة
صوّر {{product}} على {{surface}} بإضاءة نافذة جانبية ناعمة.

## السياق
- الاستخدام: صفحة منتج أو إعلان.
- الخلفية: بسيطة، بلا عناصر مشتتة.

## القواعد
- بلا انعكاس مباشر على المنتج.
- ظل واحد ناعم فقط.
- بلا نص فوق الصورة.

## شكل المخرج
صورة مربعة 1:1، المنتج في النصف السفلي ومساحة فارغة فوقه للنص.

## معيار الجودة
لو ظهر المنتج بلا ملمس أو بلمعة مبالغ فيها، أعد التوليد بإضاءة أضعف.
