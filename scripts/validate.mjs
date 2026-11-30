import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === 'source.html' || e.name === 'reference-full.png') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
}
walk(root);

const missingAssets = new Set(), missingLinks = new Set(), malay = new Map();
const malayWords = /\b(yuran|pendaftaran|hubungi|berita|kelas|pengenalan|tenaga pengajar|dasar privasi|terma dan syarat|sumbangan|bulanan|dengan|untuk|yang|adalah|ini|dan|pada|akan|dari|dibimbing|pelajar|menghafal|memahami|menawarkan|diselesaikan|disediakan|sebarang|melalui|bagi|para|annya)\b/i;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const dir = path.dirname(file);
  for (const m of html.matchAll(/(?:src|href)="([^"#?]+)"/g)) {
    const u = m[1];
    if (/^(https?:|tel:|mailto:|data:)/.test(u)) continue;
    const clean = u.replace(/^\//, '');
    let target = path.resolve(dir, clean);
    if (clean.endsWith('/')) target = path.join(target, 'index.html');
    const isAsset = /^assets\//.test(clean) || /[/\\]assets[/\\]/.test(u);
    if (!fs.existsSync(target)) {
      (isAsset ? missingAssets : missingLinks).add(`${rel} -> ${u}`);
    }
  }
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/Ujian Penilaian Kelas KAFA/gi, 'UPKK'); // proper noun kept in English copy
  const hits = [...new Set(text.match(malayWords) || [])];
  if (hits.length) malay.set(rel, hits);
}

console.log('HTML files:', htmlFiles.length);
console.log('Missing assets:', missingAssets.size, [...missingAssets].slice(0, 20));
console.log('Missing links:', missingLinks.size, [...missingLinks].slice(0, 20));
console.log('Malay remnants:', malay.size, [...malay].slice(0, 10));
