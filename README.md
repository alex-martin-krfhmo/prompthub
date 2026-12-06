# prompthub

مكتبة برومبتات عربية جاهزة للنسخ، مبنية كموقع ثابت (static) بدون أي خدمة مدفوعة.
Arabic-first prompt library. Static site, no paid services, no accounts for visitors.

## التشغيل محليًا / Run locally

```bash
npm ci
npm run dev      # http://localhost:4321
```

بناء نسخة الإنتاج مع البحث:

```bash
npm run build    # astro build + pagefind
npm run preview  # معاينة dist
```

## الفحوصات / Gates

```bash
npm run check        # astro check + validate-content + check-links
npm run gate:search  # بوابة البحث العربي (20 استعلام، النجاح 18/20)
```

- `scripts/validate-content.mjs` — مخطط كل برومبت، طول العنوان والملخص، توزيع التصنيفات.
- `scripts/check-links.mjs` — كل رابط داخلي في `dist` (878 رابطًا).
- `scripts/search-gate.mjs` — جودة البحث العربي وعزل اللغة.

## البنية / Structure

```
src/
  content/prompts/ar/*.md   محتوى البرومبتات (40)
  content/prompts/en/*.md   الترجمة الإنجليزية (فارغة حاليًا)
  content.config.ts         مخطط zod للبرومبت
  data/                     التصنيفات، الأدوات، المرادفات العربية
  i18n/                     نصوص الواجهة (ar/en) وأدوات اللغة
  layouts/Base.astro        الهيكل، canonical، hreflang، الهيدر والفوتر
  components/               البطاقات والواجهات
  pages/                    / , /categories/*, /prompts/*, /en/*
public/                     favicon، robots.txt، الأمثلة
```

## النشر / Deploy (GitHub Pages)

1. أنشئ مستودعًا عامًا باسم `prompthub`.
2. `git init && git add . && git commit -m "prompthub" && git branch -M main`
3. `git remote add origin https://github.com/<user>/prompthub.git && git push -u origin main`
4. في المستودع: Settings → Pages → Source = **GitHub Actions**.

الخطوة 4 تكفي: `.github/workflows/pages.yml` يبني الموقع ويرفع `dist` تلقائيًا عند كل push.
العنوان المجاني: `https://prompthub.github.io`.

## التكلفة / Cost

صفر. تفاصيل في `docs/COST.md`.
