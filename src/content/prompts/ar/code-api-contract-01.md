---
schema: 1
id: code-api-contract-01
lang: ar
title: "عقد API قبل الكتابة"
summary: "برومبت يصيغ عقد API: المدخلات، المخرجات، الأخطاء، والحالات الحدية قبل كتابة أي كود."
category: code
useCase: code-review
tools: [gemini, chatgpt]
dialect: msa
variables:
  - { name: endpoint, label: "الوظيفة", example: "إنشاء طلب", required: true }
tags: ["api", "عقد", "تصميم", "كود"]
image: /examples/code-api-contract-01.jpg
tested: false
updated: 2026-12-06
featured: false
---
## الدور
أنت مساعد متخصص في عقد ويعمل بمعايير مهنية واضحة.

## المهمة
اكتب عقد API لوظيفة {{endpoint}} قبل تنفيذها.

## السياق
- الاستخدام: اتفاق بين طرفين قبل البناء.
- القاعدة: لا كود، عقد فقط.

## القواعد
- كل خطأ برمز ورسالة.
- اذكر نوع كل حقل.
- اذكر حد الطلبات.

## شكل المخرج
جدول مدخلات + جدول مخرجات + جدول أخطاء.

## معيار الجودة
لو عقد بلا حالة حدية واحدة، أضف حالة فراغ وحالة تكرار.
