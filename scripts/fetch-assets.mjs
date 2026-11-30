import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://akademiasshafy.com.my';
const OUT = path.resolve('assets/img');
const pages = [
  '/', '/pendaftaran/', '/yuran-bulanan/', '/sumbangan/', '/hubungi/', '/pengenalan/',
  '/tenaga-pengajar/', '/talaqqi-bersanad/', '/tahsin-tilawah/', '/kelas-tahfiz-kanak-kanak/',
  '/tahfiz-dewasa/', '/tajwid/', '/qiraati-kanak-kanak/', '/qiraati-dewasa/',
  '/bahasa-arab-komunikasi/', '/bahasa-arab-komunikasi-2/', '/bahasa-arab-kanak-kanak/',
  '/tatabahasa-bahasa-arab/', '/persediaan-upkk/', '/ketepatan-bahasa-untuk-penyelidikan-akademik/',
  '/kelas-qiraat/', '/berita-terkini/', '/dasar-privasi/', '/terma-dan-syarat/'
];

const extra = [
  '2025/02/Talaqqi-Bersanad-2.jpg',
  '2025/02/Tahsin-Tilawah-2.jpg',
  '2025/01/Tahfiz-Kanak-Kanak-1.jpg',
  '2025/01/Tahfiz-Dewasa-1.jpg',
  '2025/01/Qiraati-1.jpg',
  '2025/01/Tajweed.jpg',
  '2025/02/Bahasa-Arab-Komunikasi.jpg'
];

const found = new Set(extra.map(p => BASE + '/wp-content/uploads/' + p));
for (const page of pages) {
  try {
    const res = await fetch(BASE + page);
    const html = await res.text();
    const matches = html.match(/https:\/\/akademiasshafy\.com\.my\/wp-content\/uploads\/[^"'\s<>]+?\.(?:jpg|jpeg|png|webp|svg)/gi) || [];
    for (const m of matches) found.add(m.replace(/&amp;/g, '&'));
  } catch (e) { console.error('page failed', page, e.message); }
}

const list = [...found];
let ok = 0, fail = 0;
for (const url of list) {
  const rel = url.replace(BASE + '/wp-content/uploads/', '').split('?')[0];
  const dest = path.join(OUT, rel);
  try {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(dest, buf);
    ok++;
  } catch (e) { fail++; console.error('FAIL', rel, e.message); }
}
console.log(`Downloaded ${ok} images, ${fail} failed.`);
