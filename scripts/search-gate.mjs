#!/usr/bin/env node
// بوابة البحث العربي: 20 استعلامًا، النجاح = 18/20 على الأقل، + عزل اللغة.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dir = path.join(root, 'src/content/prompts/ar');
const syn = JSON.parse(fs.readFileSync(path.join(root, 'src/data/synonyms.ar.json'), 'utf8'));

const norm = (s) => (s || '')
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N}\s]/gu, ' ')
  .toLowerCase();

// توسيع المرادفات: كل كلمة تنضم لمجموعتها
const groups = new Map();
for (const [, words] of Object.entries(syn)) {
  const ns = words.map(norm);
  for (const w of ns) {
    if (!groups.has(w)) groups.set(w, new Set());
    ns.forEach((x) => groups.get(w).add(x));
  }
}
const expand = (term) => groups.has(term) ? [...groups.get(term)] : [term];

const docs = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  const fm = raw.split(/^---$/m)[1] || '';
  const title = (fm.match(/^title:\s*(.+)$/m) || [])[1] || '';
  const summary = (fm.match(/^summary:\s*(.+)$/m) || [])[1] || '';
  const body = raw.split(/^---$/m).slice(2).join('---');
  return { slug: f.replace(/\.md$/, ''), title: norm(title), summary: norm(summary), body: norm(body) };
});

function search(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const scored = docs.map((d) => {
    let s = 0;
    for (const t of terms) {
      for (const v of expand(t)) {
        if (!v) continue;
        if (d.title.includes(v)) s += 6;
        if (d.summary.includes(v)) s += 3;
        if (d.body.includes(v)) s += 1;
      }
    }
    return { slug: d.slug, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  return scored;
}

const QUERIES = [
  ['صورة بورتريه سينمائي', 'img-portrait-cinematic-01'],
  ['بورترية بإضاءة جانبية دافئة', 'img-portrait-cinematic-01'],
  ['لوجو كوفي', 'img-logo-kufi-01'],
  ['صوره منتج خشب', 'img-product-wood-01'],
  ['فيديو ريل هوك', 'video-reel-hook-01'],
  ['مقطع منتج بيلف 360', 'video-product-spin-01'],
  ['b-roll مدينة', 'video-broll-city-01'],
  ['تعليق صوتي دافئ', 'audio-voiceover-warm-01'],
  ['مقدمة بودكاست', 'audio-podcast-intro-01'],
  ['سكريبت إعلان صوتي', 'audio-ad-script-01'],
  ['مراجعة كود أمنية', 'code-review-security-02'],
  ['شرح كود', 'code-explain-01'],
  ['استعلام sql', 'code-sql-01'],
  ['إعادة كتابة نص', 'text-rewrite-01'],
  ['ملخص اجتماع', 'text-meeting-notes-01'],
  ['ايميل متابعة بعد اجتماع', 'text-email-followup-01'],
  ['ترجمة عربي انجليزي', 'text-translate-ar-en-01'],
  ['خطة اطلاق منتج', 'mkt-launch-plan-01'],
  ['عنوان سيو', 'mkt-seo-title-01'],
  ['كاروسيل سوشيال', 'mkt-social-carousel-01'],
];

let pass = 0;
const rows = [];
for (const [q, expected] of QUERIES) {
  const res = search(q);
  const rank = res.findIndex((r) => r.slug === expected) + 1;
  const ok = rank > 0 && rank <= 3;
  if (ok) pass++;
  rows.push({ q, expected, rank, top: res.slice(0, 3).map((r) => r.slug).join(' | ') });
}

// عزل اللغة: لا برومبتات عربية داخل /en/
const enDir = path.join(root, 'dist/en/prompts');
const enCount = fs.existsSync(enDir) ? fs.readdirSync(enDir).length : 0;
const arCount = fs.existsSync(path.join(root, 'dist/prompts')) ? fs.readdirSync(path.join(root, 'dist/prompts')).length : 0;
const isoOk = enCount === 0;

for (const r of rows) console.log(`${r.rank > 0 && r.rank <= 3 ? 'PASS' : 'FAIL'}  ${r.q}  →  ${r.expected} @${r.rank}   [${r.top}]`);
console.log(`\nqueries passed: ${pass}/20 (need >= 18)`);
console.log(`language isolation: ar pages ${arCount}, en pages ${enCount} → ${isoOk ? 'OK' : 'LEAK'}`);
const ok = pass >= 18 && isoOk && arCount === 40;
console.log(ok ? 'GATE: PASS' : 'GATE: FAIL');
process.exit(ok ? 0 : 1);
