import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/prompts';
const langs = ['ar','en'];
const required = ['schema','id','lang','title','summary','category','useCase','tools','dialect','tags','tested','updated'];
const cats = ['image','video','text','code','audio','marketing'];
let errors = [];
let ids = new Map();
let counts = {};
let tested = 0, total = 0;

for (const lang of langs) {
  const d = path.join(dir, lang);
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.md'))) {
    total++;
    const src = fs.readFileSync(path.join(d, f), 'utf8');
    const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) { errors.push(`${lang}/${f}: no frontmatter`); continue; }
    const fm = m[1], body = m[2];
    for (const k of required) if (!new RegExp(`^${k}:`, 'm').test(fm)) errors.push(`${lang}/${f}: missing ${k}`);
    const id = (fm.match(/^id:\s*(\S+)/m) || [])[1];
    if (id !== f.replace(/\.md$/, '')) errors.push(`${lang}/${f}: id "${id}" does not match filename`);
    const key = lang + '/' + id;
    if (ids.has(key)) errors.push(`${lang}/${f}: duplicate id ${id}`); else ids.set(key, lang);
    if (!/^lang:\s*(ar|en)$/m.test(fm)) errors.push(`${lang}/${f}: bad lang`);
    const cat = (fm.match(/^category:\s*(\S+)/m) || [])[1];
    if (!cats.includes(cat)) errors.push(`${lang}/${f}: bad category ${cat}`);
    counts[cat] = (counts[cat] || 0) + 1;
    const isTested = /^tested:\s*true/m.test(fm);
    if (isTested) {
      tested++;
      if (!/^example:/m.test(fm)) errors.push(`${lang}/${f}: tested without example`);
    }
    const vars = [...body.matchAll(/\{\{([a-z][a-z0-9_]*)\}\}/g)].map(x => x[1]);
    for (const v of new Set(vars)) if (!new RegExp(`name:\\s*${v}\\b`).test(fm)) errors.push(`${lang}/${f}: variable {{${v}}} not declared`);
    const sectionsAr = ['## الدور','## المهمة','## السياق','## القواعد','## شكل المخرج','## معيار الجودة'];
    const sectionsEn = ['## Role','## Task','## Context','## Rules','## Output shape','## Quality check'];
    const sections = lang === 'ar' ? sectionsAr : sectionsEn;
    for (const s of sections) if (!body.includes(s)) errors.push(`${lang}/${f}: missing section ${s}`);
    const tags = (fm.match(/^tags:\s*\[(.*)\]/m) || [])[1];
    if (tags) { const n = tags.split(',').length; if (n < 3 || n > 8) errors.push(`${lang}/${f}: tags ${n}`); }
  }
}
for (const [c, n] of Object.entries(counts)) if (n > total * 0.3) errors.push(`category ${c} is ${n}/${total} (>30%)`);

console.log(`files: ${total} · tested: ${tested} · untested: ${total - tested}`);
console.log('per category:', JSON.stringify(counts));
if (errors.length) { console.error('ERRORS:\n' + errors.join('\n')); process.exit(1); }
console.log('content OK');
