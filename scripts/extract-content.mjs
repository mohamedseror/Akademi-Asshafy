import fs from 'node:fs/promises';
import * as cheerio from 'cheerio';

const BASE = 'https://akademiasshafy.com.my';
const pages = [
  '/pengenalan/', '/tenaga-pengajar/', '/talaqqi-bersanad/', '/tahsin-tilawah/',
  '/kelas-tahfiz-kanak-kanak/', '/tahfiz-dewasa/', '/tajwid/', '/qiraati-kanak-kanak/',
  '/qiraati-dewasa/', '/bahasa-arab-komunikasi/', '/bahasa-arab-komunikasi-2/',
  '/bahasa-arab-kanak-kanak/', '/tatabahasa-bahasa-arab/', '/persediaan-upkk/',
  '/ketepatan-bahasa-untuk-penyelidikan-akademik/', '/kelas-qiraat/',
  '/berita-terkini/', '/dasar-privasi/', '/terma-dan-syarat/'
];

const out = {};
for (const page of pages) {
  const html = await (await fetch(BASE + page)).text();
  const $ = cheerio.load(html);
  const root = $('[data-elementor-type="wp-page"]').first();
  const scope = root.length ? root : $('article');
  const blocks = [];
  scope.find('h1,h2,h3,h4,h5,h6,p,li,blockquote').each((_, el) => {
    const $el = $(el);
    const text = $el.text().replace(/\s+/g, ' ').trim();
    if (!text || text.length > 3000) return;
    const tag = el.tagName.toLowerCase();
    const parentText = $el.parent().text().replace(/\s+/g, ' ').trim();
    if (parentText === text && ['p', 'li'].includes(tag)) {
      // keep anyway, dedupe below
    }
    blocks.push({ tag, text });
  });
  const imgs = scope.find('img').map((_, el) => ({
    src: ($(el).attr('data-src') || $(el).attr('src') || '').split('?')[0],
    alt: $(el).attr('alt') || ''
  })).get().filter(i => i.src.includes('/uploads/'));
  out[page] = { blocks: blocks.filter((b, i, a) => i === 0 || a[i - 1].text !== b.text || a[i - 1].tag !== b.tag), images: [...new Map(imgs.map(i => [i.src, i])).values()] };
}
await fs.writeFile('content-raw.json', JSON.stringify(out, null, 2), 'utf8');
console.log('saved content-raw.json');
