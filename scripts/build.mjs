import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  contact, nav, heroSlides, programs, benefits, testimonials, news, faqs, pages
} from './site-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const content = JSON.parse(fs.readFileSync(path.join(root, 'content-en.json'), 'utf8'));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rootRel = (out) => {
  const depth = out.split('/').length - 1;
  return depth === 0 ? '' : '../'.repeat(depth);
};

/* ---------------- Shell ---------------- */
function socialLinks(cls = '') {
  const items = [
    [contact.facebook, 'Facebook', 'f'],
    [contact.instagram, 'Instagram', 'ig'],
    [contact.youtube, 'YouTube', 'yt'],
    [contact.telegram, 'Telegram', 'tg']
  ];
  return `<div class="socials ${cls}">${items.map(([href, label, t]) => `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${t === 'f' ? '<svg viewBox="0 0 512 512"><path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.8 90.3 226.5 208 245V328h-62.5v-72H216v-54.9c0-61.5 36.6-95.6 92.8-95.6 26.9 0 55 4.8 55 4.8v60.6h-31c-30.5 0-40 19-40 38.4V256h68.8l-11 72H292v173c118-18.5 212-121.2 212-245z"/></svg>' : t === 'ig' ? '<svg viewBox="0 0 512 512"><path d="M256 109.5c47.6 0 53.2.2 71.9 1 17.6.8 27.1 3.7 33.5 6.2 8.4 3.3 14.4 7.2 20.7 13.5s10.2 12.3 13.5 20.7c2.5 6.4 5.4 15.9 6.2 33.5.8 18.7 1 24.3 1 71.9s-.2 53.2-1 71.9c-.8 17.6-3.7 27.1-6.2 33.5-3.3 8.4-7.2 14.4-13.5 20.7s-12.3 10.2-20.7 13.5c-6.4 2.5-15.9 5.4-33.5 6.2-18.7.8-24.3 1-71.9 1s-53.2-.2-71.9-1c-17.6-.8-27.1-3.7-33.5-6.2-8.4-3.3-14.4-7.2-20.7-13.5s-10.2-12.3-13.5-20.7c-2.5-6.4-5.4-15.9-6.2-33.5-.8-18.7-1-24.3-1-71.9s.2-53.2 1-71.9c.8-17.6 3.7-27.1 6.2-33.5 3.3-8.4 7.2-14.4 13.5-20.7s12.3-10.2 20.7-13.5c6.4-2.5 15.9-5.4 33.5-6.2 18.7-.8 24.3-1 71.9-1zM256 0C204 0 197.5.1 179.6.9 161.1 1.7 148.2 4.3 137 8.6c-11.4 4.4-21 10.3-30.7 20-9.7 9.7-15.6 19.3-20 30.7C82.3 70.5 79.7 83.4 78.9 101.9 78.1 119.8 78 126.3 78 178.4s.1 58.6.9 76.5c.8 18.5 3.4 31.4 7.7 42.6 4.4 11.4 10.3 21 20 30.7 9.7 9.7 19.3 15.6 30.7 20 11.2 4.3 24.1 6.9 42.6 7.7 17.9.8 24.4.9 76.5.9s58.6-.1 76.5-.9c18.5-.8 31.4-3.4 42.6-7.7 11.4-4.4 21-10.3 30.7-20 9.7-9.7 15.6-19.3 20-30.7 4.3-11.2 6.9-24.1 7.7-42.6.8-17.9.9-24.4.9-76.5s-.1-58.6-.9-76.5c-.8-18.5-3.4-31.4-7.7-42.6-4.4-11.4-10.3-21-20-30.7-9.7-9.7-19.3-15.6-30.7-20-11.2-4.3-24.1-6.9-42.6-7.7C314.6.1 308.1 0 256 0zm0 92.2c-90.4 0-163.8 73.4-163.8 163.8S165.6 419.8 256 419.8s163.8-73.4 163.8-163.8S346.4 92.2 256 92.2zm0 270.3c-58.7 0-106.5-47.8-106.5-106.5S197.3 149.5 256 149.5s106.5 47.8 106.5 106.5-47.8 106.5-106.5 106.5zm170.2-276c-21.1 0-38.2 17.1-38.2 38.2s17.1 38.2 38.2 38.2 38.2-17.1 38.2-38.2-17.1-38.2-38.2-38.2z"/></svg>' : t === 'yt' ? '<svg viewBox="0 0 512 512"><path d="M508.6 148.4c-5.7-21.4-22.5-38.2-43.9-43.9C423.8 96 256 96 256 96s-167.8 0-208.7 8.5c-21.4 5.7-38.2 22.5-43.9 43.9C0 189.3 0 256 0 256s0 66.7 3.4 107.6c5.7 21.4 22.5 38.2 43.9 43.9C88.2 416 256 416 256 416s167.8 0 208.7-8.5c21.4-5.7 38.2-22.5 43.9-43.9C512 322.7 512 256 512 256s0-66.7-3.4-107.6zM204.8 331.2V180.8L330.2 256l-125.4 75.2z"/></svg>' : '<svg viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm117.6 180.2-25.6 97.3c-1.8 7-6.7 8.6-12.1 5.3l-50.3-38.4-24.2 23.4c-2.7 2.7-4.9 4.9-10 4.9l-3.6-51.3 93.3-84.7c4.1-3.6-.9-5.6-6.4-2l-115.5 73.8-49.8-15.7c-10.8-3.4-11-10.8 2.3-16l194.8-75.2c9-3.3 16.9 2.1 14 15.8z"/></svg>'}</a>`).join('')}</div>`;
}

function header(rel, current) {
  const menu = (items) => items.map(item => {
    const section = '/' + item.href.replace(/^\//, '').split('/')[0] + '/';
    const active = current === item.href || (item.href !== '/' && current.startsWith(section)) ? ' current' : '';
    if (item.children) return `<li class="has-children${active}"><a href="${rel}${item.href.replace(/^\//, '')}">${esc(item.label)}<i class="caret"></i></a><ul class="submenu">${menu(item.children)}</ul></li>`;
    return `<li${active}><a href="${rel}${item.href.replace(/^\//, '')}">${esc(item.label)}</a></li>`;
  }).join('');
  return `
<header class="site-header">
  <div class="topbar"><div class="container"><p>Akademi Asshafy — Bringing the Quran to life and understanding its language</p>${socialLinks()}</div></div>
  <div class="container header-inner">
    <a class="brand" href="${rel}"><img src="${rel}assets/img/2025/01/cropped-Logo-Akademi-Asshafy-125x78.jpg" alt="Akademi Asshafy logo"><span class="brand-text">Akademi Asshafy</span></a>
    <ul class="nav">${menu(nav)}</ul>
    <div class="header-cta"><a class="btn btn-sm" href="${rel}registration/">Register Now</a></div>
    <button class="menu-toggle" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="drawer-overlay"></div>
<aside class="drawer" aria-label="Mobile menu">
  <div class="drawer-head"><img src="${rel}assets/img/2025/01/cropped-Logo-Akademi-Asshafy-125x78.jpg" alt="Akademi Asshafy"><button class="drawer-close" aria-label="Close menu">&times;</button></div>
  <ul>${nav.map(item => `<li class="${item.children ? 'has-children' : ''}"><a href="${rel}${item.href.replace(/^\//, '')}">${esc(item.label)}${item.children ? '<span>+</span>' : ''}</a>${item.children ? `<ul>${item.children.map(c => `<li><a href="${rel}${c.href.replace(/^\//, '')}">${esc(c.label)}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>
  <a class="btn btn-block" href="${rel}registration/">Register Now</a>
</aside>`;
}

function footer(rel) {
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="${rel}assets/img/2025/01/cropped-Logo-Akademi-Asshafy-125x78.jpg" alt="Akademi Asshafy">
        <p>“Bringing the Quran to life and understanding its language.”</p>
        <p>${esc(contact.address)}</p>
        ${socialLinks()}
      </div>
      <div><h3>Quick Links</h3><ul class="footer-links">
        <li><a href="${rel}introduction/">About Us</a></li>
        <li><a href="${rel}teachers/">Teachers</a></li>
        <li><a href="${rel}news/">Latest News</a></li>
        <li><a href="${rel}contact/">Contact</a></li>
      </ul></div>
      <div><h3>Programmes</h3><ul class="footer-links">
        <li><a href="${rel}programs/talaqqi-bersanad/">Talaqqi Bersanad</a></li>
        <li><a href="${rel}programs/tahsin-tilawah/">Tahsin Tilawah</a></li>
        <li><a href="${rel}programs/tahfiz-children/">Tahfiz for Children</a></li>
        <li><a href="${rel}programs/tahfiz-adults/">Tahfiz for Adults</a></li>
        <li><a href="${rel}programs/tajwid/">Tajwid</a></li>
        <li><a href="${rel}programs/arabic-communication/">Arabic Communication</a></li>
      </ul></div>
      <div><h3>Get in Touch</h3>
        <p>Phone: <a href="${contact.phoneHref}">${esc(contact.phone)}</a><br>WhatsApp: <a href="${contact.whatsapp}" target="_blank" rel="noopener">Chat with us</a><br>Email: <a href="mailto:${contact.email}">${contact.email}</a></p>
        <p>Office: Tendong, Pasir Mas,<br>Kelantan Darul Naim</p>
        <ul class="footer-links">
          <li><a href="${rel}privacy/">Privacy Policy</a></li>
          <li><a href="${rel}terms/">Terms & Conditions</a></li>
          <li><a href="${rel}payments/monthly-fee/">Monthly Fee</a></li>
          <li><a href="${rel}payments/donation/">Donation</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Akademi Asshafy. All rights reserved.</span><span>Bringing the Quran to life and understanding its language.</span></div>
  </div>
</footer>
<a class="chat-fab" href="${contact.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 512 512"><path d="M256.3 8C119.3 8 8.4 119 8.4 256c0 43.7 11.4 86.4 33 124L8 504l126.3-33.1c36 19.6 76.6 30 118 30h.1c136.9 0 247.9-111 247.9-248S393.1 8 256.3 8zm0 454.2h-.1c-34.8 0-68.9-9.4-98.8-27.1l-7.1-4.2-74.9 19.6 20-73-4.6-7.5c-19.5-31.6-29.8-68.1-29.8-105.9 0-109.2 88.9-198.1 198.3-198.1 52.9 0 102.6 20.6 140 58s58 87.1 58 140.1c0 109.3-88.9 198.1-198 198.1zm108.6-148.4c-5.9-3-35.1-17.3-40.6-19.3-5.4-2-9.4-3-13.4 3s-15.3 19.3-18.7 23.3c-3.4 4-6.9 4.5-12.8 1.5-5.9-3-24.9-9.2-47.4-29.3-17.5-15.6-29.3-34.9-32.7-40.8-3.4-6-1.4-9.2 2.6-12.2 2.7-2.7 5.9-6.9 8.9-10.4 3-3.4 4-6 6-10s1-8-.5-11c-1.5-3-13.4-32.3-18.4-44.2-4.8-11.6-9.7-10-13.4-10.2h-11.4c-4 0-10.4 1.5-15.8 7.5s-20.8 20.3-20.8 49.6 21.3 57.6 24.2 61.6c3 4 41.8 63.8 101.2 89.5 14.1 6.1 25.1 9.7 33.7 12.4 14.2 4.5 27.1 3.9 37.3 2.4 11.4-1.7 35.1-14.3 40.1-28.2 4.9-13.8 4.9-25.7 3.4-28.2-1.5-2.4-5.4-3.9-11.3-6.9z"/></svg></a><span class="chat-tip">Chat with us on WhatsApp</span>`;
}

function layout({ title, description, out, body, current = '/' }) {
  const rel = rootRel(out);
  body = body.replace(/(src|href)="assets\//g, `$1="${rel}assets/`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Akademi Asshafy</title>
<meta name="description" content="${esc(description || 'Quran, Tajwid, Tahfiz and Arabic classes online and face-to-face at Akademi Asshafy, Kelantan.')}">
<link rel="icon" href="${rel}assets/img/2025/01/cropped-Icon_Akademi_Asshafy-32x32.png" sizes="32x32">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${rel}assets/css/style.css">
</head>
<body>
${header(rel, current)}
${body}
${footer(rel)}
<script src="${rel}assets/js/main.js"></script>
</body>
</html>
`;
}

/* ---------------- Content rendering ---------------- */
function renderBlocks(blocks, opts = {}) {
  let html = '', list = [], feeOpen = false, feeCards = [], feeCard = null;
  let imageIndex = 0;
  const images = opts.images || [];
  const skipFirstBrand = opts.skipFirstBrand !== false;

  const flush = () => { if (list.length) { html += `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>`; list = []; } };
  const closeFees = () => {
    if (feeCard) { feeCards.push(feeCard); feeCard = null; }
    if (feeOpen) { html += `<div class="fee-grid">${feeCards.map(c => `<div class="fee-card"><h3>${esc(c.title)}</h3><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`; feeCards = []; feeOpen = false; }
  };
  const injectImage = (where) => {
    if (!images.length || imageIndex >= images.length || where !== 'after-subtitle') return;
    const img = images[imageIndex++];
    html += `<figure><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy"></figure>`;
  };

  blocks.forEach((b, i) => {
    let text = (b.text || '').trim();
    if (skipFirstBrand && i === 0 && /^AKADEMI ASSHAFY$/i.test(text)) return;
    if (i === 1 && b.tag === 'h2' && opts.skipTitle && text.toUpperCase() === opts.skipTitle.toUpperCase()) return;

    if (b.tag === 'li') {
      if (feeOpen) { if (!feeCard) feeCard = { title: 'Individual', items: [] }; feeCard.items.push(text); }
      else list.push(text);
      return;
    }
    flush();
    if (b.tag === 'h3' && feeOpen) {
      if (feeCard) feeCards.push(feeCard);
      feeCard = { title: text, items: [] };
      return;
    }
    if (b.tag === 'h4' && /FEE|YURAN/i.test(text)) {
      closeFees(); feeOpen = true; feeCards = []; feeCard = null;
      html += `<h4>${esc(text)}</h4>`;
      return;
    }
    if (b.tag !== 'h3') closeFees();
    if (b.tag === 'h2' || b.tag === 'h4' || b.tag === 'h3') {
      html += `<${b.tag}>${esc(text)}</${b.tag}>`;
      if (b.tag === 'h4' && i < 4) injectImage('after-subtitle');
      return;
    }
    if (b.tag === 'p') {
      if (/^1\.[\s]*ONLINE/i.test(text)) {
        html += `<h3>1. Online Learning</h3><p>${esc(text.replace(/^1\.[\s]*ONLINE\s*/i, ''))}</p>`;
      } else if (/^2\.[\s]*FACE-TO-FACE/i.test(text)) {
        html += `<h3>2. Face-to-Face Learning</h3><p>${esc(text.replace(/^2\.[\s]*FACE-TO-FACE\s*/i, ''))}</p>`;
      } else if (/^1\.[\s]*BELAJAR/i.test(text)) {
        html += `<h3>1. Online Learning</h3><p>${esc(text.replace(/^1\..*?ONLINE\s*/i, ''))}</p>`;
      } else if (/^2\.[\s]*BELAJAR/i.test(text)) {
        html += `<h3>2. Face-to-Face Learning</h3><p>${esc(text.replace(/^2\..*?BERSEMUKA\s*/i, ''))}</p>`;
      } else {
        html += `<p>${esc(text)}</p>`;
      }
      return;
    }
  });
  flush(); closeFees();
  if (opts.appendImages) images.slice(imageIndex).forEach(img => { html += `<figure><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy"></figure>`; });
  return html;
}

function teacherHTML(blocks, images) {
  let introHtml = '', cards = [], current = null, intro = false, imgIdx = 0, creds = [];
  const closeTeacher = () => {
    if (current) {
      cards.push({ name: current.name, role: current.role, img: current.img, creds: creds.slice() });
      current = null; creds = [];
    }
  };
  blocks.forEach((b, i) => {
    if (i === 0 && /^AKADEMI ASSHAFY$/i.test(b.text)) return;
    if (i === 1 && b.tag === 'h2') return;

    if (b.tag === 'h4') {
      closeTeacher();
      intro = true;
      introHtml += `<div class="teacher-intro"><h2>${esc(b.text)}</h2>`;
      return;
    }
    if (intro && b.tag === 'p') {
      introHtml += `<p>${esc(b.text)}</p></div>`;
      intro = false;
      return;
    }
    if (b.tag === 'h3') {
      closeTeacher();
      const img = images[imgIdx++] || { src: '', alt: '' };
      current = { name: b.text, role: '', img: img.src };
      creds = [];
      return;
    }
    if (current && b.tag === 'p' && /^TEACHER|ADMIN/i.test(b.text)) {
      current.role = b.text;
      return;
    }
    if (current && b.tag === 'li') creds.push(b.text);
  });
  closeTeacher();

  const cardHtml = cards.map((c, i) => `
    <article class="tc-card" data-index="${i}">
      <figure class="tc-photo"><img src="${esc(c.img)}" alt="${esc(c.name)}" width="500" height="610" loading="lazy"></figure>
      <div class="tc-body">
        <h3>${esc(c.name)}</h3>
        <div class="tc-role">${esc(c.role)}</div>
        <ul class="tc-creds">${c.creds.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </article>`).join('');

  const dotsHtml = cards.map((c, i) => `<button class="tc-dot" data-index="${i}" aria-label="Show ${esc(c.name)}"></button>`).join('');

  return introHtml + `
  <section class="teacher-carousel" aria-label="Our teachers">
    <div class="tc-stage">
      <div class="tc-ring" data-tc-ring>
        ${cardHtml}
      </div>
    </div>
    <div class="tc-controls">
      <button class="tc-btn tc-prev" aria-label="Previous teacher">&#8249;</button>
      <div class="tc-dots">${dotsHtml}</div>
      <button class="tc-btn tc-next" aria-label="Next teacher">&#8250;</button>
    </div>
    <p class="tc-hint">Drag or use the arrows to rotate · click a card to bring it forward</p>
  </section>`;
}

function sidebar(title, links, ctaHref, ctaLabel) {
  return `<aside class="sidebar"><h3>${esc(title)}</h3><ul>${links.map(([label, href]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul><a class="btn btn-block" href="${ctaHref}">${esc(ctaLabel)}</a></aside>`;
}

/* ---------------- Homepage ---------------- */
function homepage() {
  const out = 'index.html';
  const hero = `<section class="hero" data-slides='${esc(JSON.stringify(heroSlides))}'>
    ${heroSlides.map((s, i) => `<div class="hero-slide${i === 0 ? ' active' : ''}" style="background-image:url('${s.img}')"></div>`).join('')}
    <div class="hero-content">
      <span class="hero-kicker" data-hero-kicker>${esc(heroSlides[0].title + ' · ' + heroSlides[0].kicker)}</span>
      <h1>Quran &amp; Arabic Learning,<br>Rooted in Tradition</h1>
      <p data-hero-text>${esc(heroSlides[0].text)}</p>
      <div class="hero-actions"><a class="btn" href="registration/">Register Now</a><a class="btn btn-outline" href="introduction/">Explore Our Classes</a></div>
    </div>
    <button class="hero-arrow prev" aria-label="Previous slide">&#8249;</button><button class="hero-arrow next" aria-label="Next slide">&#8250;</button>
    <div class="hero-dots">${heroSlides.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" aria-label="Slide ${i + 1}"></button>`).join('')}</div>
    <button class="hero-pause" aria-label="Pause slideshow" aria-pressed="false"><span></span><span></span></button>
    <span class="sr-only" aria-live="polite" data-hero-status></span>
  </section>`;

  const intro = `<section class="intro"><div class="container intro-grid">
    <div class="intro-figure"><img src="assets/img/2025/01/Kenali-Kami-Akademi-Asshafy-1.jpg" alt="Akademi Asshafy students" loading="lazy"></div>
    <div><span class="eyebrow">Welcome to Akademi Asshafy</span><h4>Learning the Quran &amp; Its Language</h4>
      <p>Akademi Asshafy is a centre dedicated to uplifting the knowledge of the Quran and the Arabic language. We believe that education grounded in the Quran and Sunnah is the foundation for a faithful, knowledgeable and virtuous generation.</p>
      <p>Established in 2018, our programmes have attracted students from all walks of life across Peninsular Malaysia. Our teachers are highly skilled in Arabic and Islamic studies, holding degrees from local and international institutions and Ijazah in Quran recitation through the Hafs narration from Asim and other narrations.</p>
      <p>We offer systematic, comprehensive Quran, Arabic and Tahfiz programmes for learners of every age — from children to adults — through online and face-to-face classes.</p>
      <div class="signature">“Bringing the Quran to life and understanding its language.”</div>
      <p style="margin-top:22px"><a class="btn" href="introduction/">Read More About Us</a></p>
    </div>
  </div></section>`;

  const counters = `<section class="counters"><div class="container counter-grid">
    <div class="counter"><i>&#9678;</i><div class="num" data-count="2018" data-suffix="">0</div><div class="label">Established In</div></div>
    <div class="counter"><i>&#9678;</i><div class="num" data-count="12" data-suffix="">0</div><div class="label">Programmes</div></div>
    <div class="counter"><i>&#9678;</i><div class="num" data-count="3" data-suffix="">0</div><div class="label">Branches</div></div>
    <div class="counter"><i>&#9678;</i><div class="num" data-count="100" data-suffix="">0</div><div class="label">Students</div></div>
  </div></section>`;

  const programCards = `<section class="programs"><div class="container">
    <div class="section-head"><span class="eyebrow">What We Offer</span><h2>Our Programmes</h2><div class="rule"></div><p>Structured courses for children, adults and families — at a pace that suits you.</p></div>
    <div class="card-grid">${programs.map(p => `<article class="card"><div class="card-media"><img src="${p.img}" alt="${esc(p.title)}" loading="lazy"></div><div class="card-body"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><a class="btn btn-sm btn-outline" href="${p.href}">More Info</a></div></article>`).join('')}</div>
  </div></section>`;

  const quote = `<section class="quote-strip"><div class="container quote-inner">
    <img src="assets/img/2025/01/Al-Baqarah-ayat-261-768x275.png" alt="Verse from Al-Baqarah 2:261" loading="lazy">
    <div><blockquote>“The likeness of those who spend their wealth in the way of Allah is as the likeness of a grain of corn that grows seven ears, and each ear has a hundred grains. Allah gives manifold increase to whom He wills.”</blockquote><cite>Quran · Al-Baqarah 2:261</cite></div>
  </div></section>`;

  const why = `<section class="benefits"><div class="container">
    <div class="section-head"><span class="eyebrow">Why Choose Us</span><h2>A Better Way to Learn</h2><div class="rule"></div></div>
    <div class="benefit-grid">${benefits.map(b => `<div class="benefit"><div class="ico">${b.ico}</div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join('')}</div>
  </div></section>`;

  const testi = `<section class="testimonials"><div class="container">
    <div class="section-head"><span class="eyebrow">Feedback</span><h2>What Our Students Say</h2><div class="rule"></div></div>
    <div class="testi-wrap"><div class="testi-track">${testimonials.map(t => `<div class="testi reveal"><img src="${t.img}" alt="${esc(t.name)}" loading="lazy"><div><div class="stars">★★★★★</div><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div></div>`).join('')}</div>
      <div class="testi-nav"><button class="testi-prev" aria-label="Previous testimonial">&#8249;</button><button class="testi-next" aria-label="Next testimonial">&#8250;</button></div>
    </div>
  </div></section>`;

  const newsSection = `<section class="news"><div class="container">
    <div class="section-head"><span class="eyebrow">From the Academy</span><h2>Latest News</h2><div class="rule"></div></div>
    <div class="card-grid">${news.map(n => `<article class="news-card"><img src="${n.img}" alt="${esc(n.title)}" loading="lazy"><div class="body"><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p><a href="${n.href}">Read More →</a></div></article>`).join('')}</div>
  </div></section>`;

  const faq = `<section class="faq"><div class="container" style="max-width:900px">
    <div class="section-head"><span class="eyebrow">Questions</span><h2>Frequently Asked Questions</h2><div class="rule"></div></div>
    ${faqs.map(([q, a]) => `<div class="faq-item"><button class="faq-q">${esc(q)}</button><div class="faq-a">${esc(a)}</div></div>`).join('')}
  </div></section>`;

  const visit = `<section class="section-sm" style="background:var(--mist)"><div class="container text-center">
    <span class="eyebrow">Visit Us</span><h2>Come and Learn With Us</h2>
    <p class="lead">${esc(contact.addressClass)}</p>
    <p>Call or WhatsApp <a href="${contact.phoneHref}">${esc(contact.phone)}</a> · Email <a href="mailto:${contact.email}">${contact.email}</a></p>
    <a class="btn" href="contact/">Contact Us</a>
  </div></section>`;

  ensureDir(out);
  fs.writeFileSync(path.join(root, out), layout({ title: 'Home', description: 'Akademi Asshafy offers Quran, Tajwid, Tahfiz and Arabic classes online and face-to-face in Kelantan, Malaysia.', out, current: '/', body: hero + intro + counters + programCards + quote + why + testi + newsSection + faq + visit }));
}

/* ---------------- Inner pages ---------------- */
function ensureDir(out) { const dir = path.dirname(path.join(root, out)); if (dir) fs.mkdirSync(dir, { recursive: true }); }

function buildContentPage(page) {
  const data = content[page.src] || { blocks: [], images: [] };
  const rel = rootRel(page.out);
  let prose;
  if (page.kind === 'teachers') {
    prose = teacherHTML(data.blocks, data.images);
  } else if (page.kind === 'news') {
    prose = `<div class="card-grid">${data.images.map((img, i) => `<article class="card"><div class="card-media"><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy"></div><div class="card-body"><h3>${esc((data.blocks[i * 2] || {}).text || '')}</h3><p>${esc(((data.blocks[i * 2 + 1] || {}).text || '').slice(0, 180))}…</p><a class="btn btn-sm btn-outline" href="${rel}news/">Read More</a></div></article>`).join('')}</div>`;
  } else {
    prose = renderBlocks(data.blocks, { images: data.images, skipTitle: page.title, appendImages: page.src === '/pengenalan/' });
  }

  const related = programs.slice(0, 6).map(p => [p.title, rel + p.href.replace(/^\//, '')]);
  const side = sidebar('Other Programmes', related, rel + 'registration/', 'Register Now');
  const body = `
<section class="page-hero"><div class="container">
  <div class="crumb"><a href="${rel}">Home</a> / ${esc(page.title)}</div>
  <h1>${esc(page.title)}</h1><p>${esc(page.sub)}</p>
</div></section>
<section class="inner-content"><div class="container ${page.kind === 'teachers' || page.kind === 'news' ? '' : ''}">
  <div class="content-layout${page.kind === 'teachers' || page.kind === 'news' ? ' full' : ''}">
    <div class="prose">${prose}${page.kind !== 'teachers' && page.kind !== 'news' ? `<hr style="border:0;border-top:1px solid #eee;margin:40px 0"><p><a class="btn" href="${rel}registration/">Register Now</a> <a class="btn btn-outline" href="${rel}contact/">Ask a Question</a></p>` : ''}</div>
    ${page.kind === 'teachers' || page.kind === 'news' ? '' : side}
  </div>
</div></section>`;
  ensureDir(page.out);
  fs.writeFileSync(path.join(root, page.out), layout({ title: page.title, description: page.sub, out: page.out, current: '/' + page.out.replace(/\/index\.html$/, ''), body }));
}

/* ---------------- Custom form pages ---------------- */
const classOptions = [
  'Talaqqi Bersanad', 'Tahsin Tilawah', 'Tahfiz for Children', 'Tahfiz for Adults', 'Tajwid',
  'Qiraati', 'Qiraati for Adults', 'Arabic Communication', 'Arabic Communication 2',
  'Arabic for Children', 'Arabic Grammar'
];
const f = (label, name, type = 'text', required = true, extra = '') => `<div class="field"><label for="${name}">${label}${required ? ' <span class="req">*</span>' : ''}</label><input id="${name}" name="${name}" type="${type}" ${required ? 'required' : ''} ${extra}></div>`;
const sel = (label, name, options, required = true) => `<div class="field"><label for="${name}">${label}${required ? ' <span class="req">*</span>' : ''}</label><select id="${name}" name="${name}" ${required ? 'required' : ''}><option value="">— Please select —</option>${options.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select></div>`;
const consent = `<div class="consent"><input type="checkbox" id="consent" name="consent" required><label for="consent">I consent to Akademi Asshafy storing and using my details to process my registration, payment and enquiries, as described in the Privacy Policy. <span class="req">*</span></label></div>`;
const payNote = (title, amount) => `<div class="payment-note"><h3>${esc(title)}</h3><p><strong>Amount: ${esc(amount)}</strong></p><p><strong>Option 1 — Online Payment (FPX):</strong> Secure online payments are processed by <strong>Billplz Sdn. Bhd.</strong> on behalf of Akademi Asshafy. You will be redirected to a secure Billplz page to complete your FPX payment.</p><span class="billplz-badge">Billplz · FPX</span><p><strong>Option 2 — Manual Payment (Bank Transfer / Bank-In):</strong> Transfer the amount to the academy account, then upload your payment proof below or send it to our team via WhatsApp at 018-907 1425.</p><p class="hint">After submitting the form, your details will be opened in WhatsApp ready to send to our team. Please attach your payment receipt there.</p></div>`;

function customPage({ out, title, sub, body }) {
  const rel = rootRel(out);
  ensureDir(out);
  fs.writeFileSync(path.join(root, out), layout({ title, description: sub, out, current: '/' + out.replace(/\/index\.html$/, ''), body: `
<section class="page-hero"><div class="container"><div class="crumb"><a href="${rel}">Home</a> / ${esc(title)}</div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div></section>
<section class="inner-content"><div class="container">${body.replace(/__REL__/g, rel)}</div></section>` }));
}

customPage({
  out: 'registration/index.html', title: 'Registration',
  sub: 'Join a Quran or Arabic programme at Akademi Asshafy. Registration fee: RM50.00.',
  body: `<div class="form-wrap"><form novalidate data-form="Course Registration">
  ${payNote('Registration Fee', 'RM50.00')}
  <fieldset><legend>A. Student Information</legend><div class="grid2">
    ${f('Full Name', 'studentName')}${f('Date of Birth', 'dob', 'date')}
    ${f('Age', 'age', 'number')}${sel('Gender', 'gender', ['Male', 'Female'])}
    ${f('Nationality', 'nationality')}${f('Phone Number', 'studentPhone', 'tel')}
  </div>${f('Email Address', 'studentEmail', 'email')}${f('Home Address', 'studentAddress', 'text', false)}</fieldset>
  <fieldset><legend>B. Parent / Guardian Information</legend><div class="grid2">
    ${f('Full Name', 'guardianName')}${f('Relationship', 'relationship')}
    ${f('Phone Number', 'guardianPhone', 'tel')}${f('Email Address', 'guardianEmail', 'email')}
    ${f('Occupation', 'occupation', 'text', false)}
  </div>${f('Address', 'guardianAddress', 'text', false)}</fieldset>
  <fieldset><legend>C. Class Information</legend>
    ${sel('Choose a Class', 'className', classOptions)}
    ${sel('Class Mode', 'classMode', ['Online Class', 'Face-to-face in Pasir Mas, Kelantan'])}
    ${f('Preferred Class Days / Time', 'preferredTime', 'text', false)}
    ${f('Preferred Start Date', 'startDate', 'date', false)}
  </fieldset>
  <fieldset><legend>D. Guardian Consent</legend>${consent}</fieldset>
  ${f('Payment Proof / Reference Number', 'paymentProof', 'text', false)}
  <button class="btn btn-block" type="submit">Submit Registration</button>
  <div class="form-msg"></div>
</form></div>`
});

customPage({
  out: 'payments/monthly-fee/index.html', title: 'Monthly Fee Payment',
  sub: 'Submit your monthly fee details and payment proof to Akademi Asshafy.',
  body: `<div class="form-wrap"><form novalidate data-form="Monthly Fee Payment">
  ${payNote('Monthly Fee', 'According to your programme')}
  <fieldset><legend>Payment Details</legend><div class="grid2">
    ${f('Parent / Guardian Name', 'parentName')}${f('Student Name', 'studentName')}
    ${f('Phone Number', 'phone', 'tel')}${f('Email Address', 'email', 'email')}
    ${sel('Month', 'month', ['January','February','March','April','May','June','July','August','September','October','November','December'])}
    ${f('Year', 'year', 'number')}
    ${f('Amount Paid (RM)', 'amount', 'number')}${sel('Payment Method', 'method', ['Online Payment (FPX)', 'Manual Payment (Transfer / Bank-In)'])}
    ${f('Date of Payment', 'payDate', 'date')}${f('Time of Payment', 'payTime', 'time', false)}
  </div>${f('Payment Proof / Reference Number', 'proof', 'text', false)}</fieldset>
  <fieldset><legend>Consent</legend>${consent}</fieldset>
  <button class="btn btn-block" type="submit">Submit Payment Details</button><div class="form-msg"></div>
</form></div>`
});

customPage({
  out: 'payments/donation/index.html', title: 'Donation',
  sub: 'Support the work of Akademi Asshafy. Every contribution helps us teach the Quran and Arabic.',
  body: `<div class="form-wrap"><form novalidate data-form="Donation">
  ${payNote('Donation', 'Any amount')}
  <fieldset><legend>Donor Information</legend><div class="grid2">
    ${f('Full Name', 'donorName')}${f('Phone Number', 'phone', 'tel')}
    ${f('Email Address', 'email', 'email')}${f('Amount Donated (RM)', 'amount', 'number')}
    ${sel('Payment Method', 'method', ['Online Payment (FPX)', 'Manual Payment (Transfer / Bank-In)'])}
    ${f('Date of Donation', 'date', 'date')}
  </div>${f('Address', 'address', 'text', false)}${f('Time of Donation', 'time', 'time', false)}${f('Payment Proof / Reference Number', 'proof', 'text', false)}</fieldset>
  <fieldset><legend>Consent</legend>${consent}</fieldset>
  <button class="btn btn-block" type="submit">Submit Donation Details</button><div class="form-msg"></div>
</form></div>`
});

customPage({
  out: 'contact/index.html', title: 'Contact Us',
  sub: 'Questions about classes, fees or registration? Send us a message and we will get back to you.',
  body: `<div class="contact-grid">
  <div class="contact-card"><div class="ico">&#9742;</div><h3>Call / WhatsApp</h3><p><a href="${contact.phoneHref}">${esc(contact.phone)}</a><br><a href="${contact.whatsapp}" target="_blank" rel="noopener">Chat on WhatsApp</a></p></div>
  <div class="contact-card"><div class="ico">&#9993;</div><h3>Email</h3><p><a href="mailto:${contact.email}">${contact.email}</a></p></div>
  <div class="contact-card"><div class="ico">&#6159;</div><h3>Address</h3><p>${esc(contact.addressClass)}</p></div>
  <div class="contact-card"><div class="ico">&#9200;</div><h3>Office Hours</h3><p>Sunday – Thursday<br>8:00 am – 5:00 pm</p></div>
</div>
<div class="form-wrap"><form novalidate data-form="Contact Enquiry">
  <fieldset><legend>Send Us a Message</legend><div class="grid2">
    ${f('Full Name', 'name')}${f('Phone Number', 'phone', 'tel')}
    ${f('Email Address', 'email', 'email')}${f('Subject', 'subject')}
  </div><div class="field"><label for="message">Message <span class="req">*</span></label><textarea id="message" name="message" required></textarea></div>
  ${consent}
  </fieldset>
  <button class="btn btn-block" type="submit">Send Message</button><div class="form-msg"></div>
</form></div>`
});

/* ---------------- Run ---------------- */
homepage();
pages.forEach(buildContentPage);
console.log('Built:', 1 + pages.length + 4, 'pages');
