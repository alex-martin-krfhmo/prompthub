#!/usr/bin/env node
// بوابة البحث: عربي 20 استعلامًا (≥18) + إنجليزي 10 استعلامات (≥8) + عزل اللغة.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const syn = JSON.parse(fs.readFileSync(path.join(root, 'src/data/synonyms.ar.json'), 'utf8'));

const norm = (s) => (s || '')
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N}\s]/gu, ' ')
  .toLowerCase();

const groups = new Map();
for (const [, words] of Object.entries(syn)) {
  const ns = words.map(norm);
  for (const w of ns) {
    if (!groups.has(w)) groups.set(w, new Set());
    ns.forEach((x) => groups.get(w).add(x));
  }
}
const expand = (term) => groups.has(term) ? [...groups.get(term)] : [term];

function loadDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    const fm = raw.split(/^---$/m)[1] || '';
    const title = (fm.match(/^title:\s*(.+)$/m) || [])[1] || '';
    const summary = (fm.match(/^summary:\s*(.+)$/m) || [])[1] || '';
    const body = raw.split(/^---$/m).slice(2).join('---');
    return { slug: f.replace(/\.md$/, ''), title: norm(title), summary: norm(summary), body: norm(body) };
  });
}

const docs = { ar: loadDir(path.join(root, 'src/content/prompts/ar')), en: loadDir(path.join(root, 'src/content/prompts/en')) };

function search(lang, q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  return docs[lang].map((d) => {
    let s = 0;
    for (const t of terms) {
      for (const v of (lang === 'ar' ? expand(t) : [t])) {
        if (!v) continue;
        if (d.title.includes(v)) s += 6;
        if (d.summary.includes(v)) s += 3;
        if (d.body.includes(v)) s += 1;
      }
    }
    return { slug: d.slug, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
}

const AR = [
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

const EN = [
  ['cinematic portrait side light', 'img-portrait-cinematic-01'],
  ['black and white portrait', 'img-cinematic-bw-01'],
  ['logo mark kufi geometry', 'img-logo-kufi-01'],
  ['product turntable 360', 'video-product-spin-01'],
  ['reel hook vertical', 'video-reel-hook-01'],
  ['warm voiceover read', 'audio-voiceover-warm-01'],
  ['security review payment function', 'code-review-security-02'],
  ['sql query from question', 'code-sql-01'],
  ['meeting notes owners dates', 'text-meeting-notes-01'],
  ['launch plan two weeks', 'mkt-launch-plan-01'],
];

function run(label, lang, queries, need) {
  let pass = 0;
  for (const [q, expected] of queries) {
    const res = search(lang, q);
    const rank = res.findIndex((r) => r.slug === expected) + 1;
    const ok = rank > 0 && rank <= 3;
    if (ok) pass++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  [${label}] ${q}  ->  ${expected} @${rank}   [${res.slice(0, 3).map((r) => r.slug).join(' | ')}]`);
  }
  console.log(`${label}: ${pass}/${queries.length} (need >= ${need})`);
  return { pass, ok: pass >= need };
}

const arRes = run('ar', 'ar', AR, 18);
const enRes = run('en', 'en', EN, 8);

// عزل اللغة على الصفحات المبنية
const dist = path.join(root, 'dist');
const countDirs = (p) => (fs.existsSync(p) ? fs.readdirSync(p).filter((d) => fs.statSync(path.join(p, d)).isDirectory()).length : 0);
const arPages = countDirs(path.join(dist, 'prompts'));
const enPages = countDirs(path.join(dist, 'en/prompts'));
const isoOk = arPages === 40 && enPages === 40;
console.log(`pages: ar ${arPages}, en ${enPages} -> ${isoOk ? 'OK' : 'MISMATCH'}`);

const ok = arRes.ok && enRes.ok && isoOk;
console.log(ok ? 'GATE: PASS' : 'GATE: FAIL');
process.exit(ok ? 0 : 1);
