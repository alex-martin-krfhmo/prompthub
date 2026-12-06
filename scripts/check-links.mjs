import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);
const BASE = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
const stripBase = (u) => (BASE && u.startsWith(BASE + '/')) ? u.slice(BASE.length) : u;
const exists = (u) => {
  const clean = stripBase(u.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') return fs.existsSync(path.join(dist, 'index.html'));
  const p = path.join(dist, clean);
  return fs.existsSync(p) || fs.existsSync(p + 'index.html') || fs.existsSync(p + '.html');
};
let broken = 0, checked = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    checked++;
    if (!exists(m[1])) { broken++; if (broken <= 15) console.error(`broken ${m[1]} in ${f}`); }
  }
}
console.log(`links checked: ${checked} · broken: ${broken}`);
if (broken) process.exit(1);
