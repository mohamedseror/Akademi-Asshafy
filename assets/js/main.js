/* Akademi Asshafy — interactions */
(function () {
  'use strict';

  /* ---------- Mobile drawer ---------- */
  var body = document.body;
  var toggle = document.querySelector('.menu-toggle');
  var close = document.querySelector('.drawer-close');
  var overlay = document.querySelector('.drawer-overlay');
  function setDrawer(open) { body.classList.toggle('drawer-open', open); }
  if (toggle) toggle.addEventListener('click', function () { setDrawer(true); });
  if (close) close.addEventListener('click', function () { setDrawer(false); });
  if (overlay) overlay.addEventListener('click', function () { setDrawer(false); });
  document.querySelectorAll('.drawer .has-children > a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      a.parentElement.classList.toggle('open');
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

  /* ---------- Desktop dropdowns (click also works) ---------- */
  document.querySelectorAll('.nav > li.has-children > a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (window.innerWidth <= 921) return;
      e.preventDefault();
      var li = a.parentElement;
      var wasOpen = li.classList.contains('open');
      document.querySelectorAll('.nav > li.open').forEach(function (x) { x.classList.remove('open'); });
      if (!wasOpen) li.classList.add('open');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav > li.has-children')) {
      document.querySelectorAll('.nav > li.open').forEach(function (x) { x.classList.remove('open'); });
    }
  });

  /* ---------- Hero slider (with pause, keyboard access and reduced motion) ---------- */
  var hero = document.querySelector('.hero');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dots button'));
  var heroContent = document.querySelector('.hero-content');
  var kickerEl = document.querySelector('[data-hero-kicker]');
  var textEl = document.querySelector('[data-hero-text]');
  var statusEl = document.querySelector('[data-hero-status]');
  var pauseBtn = document.querySelector('.hero-pause');
  if (slides.length) {
    var slideData = [];
    try { slideData = JSON.parse(hero.getAttribute('data-slides') || '[]'); } catch (e) { slideData = []; }
    var idx = 0, timer = null, copyTimer = null, paused = false, inView = true;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setPauseUI() {
      if (!pauseBtn) return;
      pauseBtn.classList.toggle('paused', paused);
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    }
    if (reduce) { paused = true; setPauseUI(); }

    function updateCopy() {
      var s = slideData[idx];
      if (!s) return;
      if (copyTimer) clearTimeout(copyTimer);
      if (heroContent) heroContent.classList.add('is-changing');
      copyTimer = setTimeout(function () {
        if (kickerEl) kickerEl.textContent = s.title + ' · ' + s.kicker;
        if (textEl) textEl.textContent = s.text;
        if (heroContent) heroContent.classList.remove('is-changing');
        if (statusEl) statusEl.textContent = 'Slide ' + (idx + 1) + ' of ' + slides.length + ': ' + s.title;
      }, reduce ? 0 : 220);
    }
    function show(n, userAction) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === idx);
        d.setAttribute('aria-label', 'Slide ' + (i + 1) + (i === idx ? ' (current)' : ''));
      });
      if (userAction) updateCopy();
    }
    function canAuto() { return !paused && !reduce && inView && document.visibilityState !== 'hidden'; }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { stop(); if (canAuto()) timer = setInterval(function () { show(idx + 1, true); }, 6000); }
    function sync() { if (canAuto()) start(); else stop(); }

    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i, true); sync(); }); });
    var prev = document.querySelector('.hero-arrow.prev');
    var next = document.querySelector('.hero-arrow.next');
    if (prev) prev.addEventListener('click', function () { show(idx - 1, true); sync(); });
    if (next) next.addEventListener('click', function () { show(idx + 1, true); sync(); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () { paused = !paused; setPauseUI(); sync(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', sync);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', sync);
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; sync(); }, { threshold: .25 }).observe(hero);
    }
    show(0, false);
    sync();
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (x) { x.classList.remove('open'); });
      if (!open) item.classList.add('open');
    });
  });

  /* ---------- Testimonials ---------- */
  var track = document.querySelector('.testi-track');
  if (track) {
    var items = track.children.length;
    var tIdx = 0;
    function tShow(n) { tIdx = (n + items) % items; track.style.transform = 'translateX(-' + (tIdx * 100) + '%)'; }
    var tp = document.querySelector('.testi-prev');
    var tn = document.querySelector('.testi-next');
    if (tp) tp.addEventListener('click', function () { tShow(tIdx - 1); });
    if (tn) tn.addEventListener('click', function () { tShow(tIdx + 1); });
    tShow(0);
  }

  /* ---------- Counters (animate once when visible) ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('.counter .num'));
  if (counters.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;
        var started = null;
        function step(ts) {
          if (!started) started = ts;
          var p = Math.min((ts - started) / 1100, 1);
          el.textContent = Math.round(target * p) + (el.getAttribute('data-suffix') || '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    }, { threshold: .4 });
    counters.forEach(function (c) { observer.observe(c); });
  }

  /* ---------- Forms: accessible validation + WhatsApp handoff (static site) ---------- */
  var whatsapp = '60189071425';
  var email = 'akademiasshafy@gmail.com';

  function fieldLabel(c) {
    return c.labels && c.labels[0] ? c.labels[0].textContent.replace('*', '').trim() : c.name;
  }
  function clearErrors(form) {
    var summary = form.querySelector('.error-summary');
    if (summary) summary.remove();
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (c) { c.removeAttribute('aria-invalid'); });
  }
  function showErrors(form, controls) {
    clearErrors(form);
    var invalid = controls.filter(function (c) { return !c.checkValidity(); });
    if (!invalid.length) return;
    var summary = document.createElement('div');
    summary.className = 'error-summary';
    summary.setAttribute('role', 'alert');
    summary.tabIndex = -1;
    var heading = document.createElement('h2');
    heading.textContent = 'There is a problem';
    summary.appendChild(heading);
    var list = document.createElement('ul');
    invalid.forEach(function (c) {
      if (!c.id) c.id = 'field-' + c.name;
      c.setAttribute('aria-invalid', 'true');
      var li = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + c.id;
      link.textContent = fieldLabel(c) + ': ' + c.validationMessage;
      li.appendChild(link);
      list.appendChild(li);
    });
    summary.appendChild(list);
    form.insertBefore(summary, form.firstChild);
    summary.focus();
  }

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var controls = Array.prototype.slice.call(form.querySelectorAll('input:not([type=checkbox]):not([type=file]), select, textarea'));
    form.addEventListener('input', function () { if (form.checkValidity()) clearErrors(form); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        showErrors(form, controls);
        return;
      }
      clearErrors(form);
      var lines = ['Assalamu\'alaikum, Akademi Asshafy.', '', 'Form: ' + form.getAttribute('data-form')];
      controls.forEach(function (c) {
        if (!c.name || !c.value) return;
        lines.push(fieldLabel(c) + ': ' + c.value);
      });
      var checked = form.querySelectorAll('input[type=checkbox]:checked');
      if (checked.length) lines.push('Consent: given');
      lines.push('', 'Payment proof / attachment: please send separately via WhatsApp or email.');
      var msg = lines.join('\n');
      var msgBox = form.parentElement.querySelector('.form-msg');
      if (msgBox) {
        msgBox.setAttribute('role', 'status');
        msgBox.textContent = 'Thank you. Your details are ready — we have opened WhatsApp so you can send them to our team. If WhatsApp did not open, email ' + email + ' or call 018-907 1425.';
        msgBox.classList.add('show');
      }
      window.open('https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
    });
  });

  /* ---------- Scroll reveal: fade + slide up on enter (staggered) ---------- */
  (function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('is-visible'); });
      return;
    }
    // stagger within same parent
    var groups = {};
    els.forEach(function (el) {
      var key = el.parentElement ? el.parentElement.className : 'root';
      if (!groups[key]) groups[key] = [];
      groups[key].push(el);
    });
    Object.keys(groups).forEach(function (key) {
      groups[key].forEach(function (el, idx) {
        el.style.transitionDelay = (idx * 0.12) + 's';
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ---------- 3D journey page-flip on scroll ---------- */
  (function initJourney() {
    var section = document.querySelector('.journey-3d');
    if (!section) return;
    var pages = section.querySelectorAll('.journey-page');
    var n = pages.length;
    if (!n) return;
    function update() {
      var rect = section.getBoundingClientRect();
      var total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      var scrolled = Math.min(Math.max(-rect.top, 0), total);
      var progress = scrolled / total;
      var perPage = 1 / n;
      pages.forEach(function (page, i) {
        var start = i * perPage;
        var p = (progress - start) / perPage;
        p = Math.min(Math.max(p, 0), 1);
        if (i === n - 1) {
          page.style.transform = 'rotateX(0deg)';
          page.style.opacity = '1';
          return;
        }
        var flip = p * 180;
        page.style.transform = 'rotateX(' + (-flip) + 'deg)';
        page.style.opacity = p < 0.55 ? '1' : String(1 - (p - 0.55) * 2.2);
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ---------- Teacher 3D carousel (rotating ring) ---------- */
  (function initTeacherCarousel() {
    var stage = document.querySelector('.tc-stage');
    var ring = document.querySelector('[data-tc-ring]');
    if (!stage || !ring) return;
    var cards = Array.prototype.slice.call(ring.querySelectorAll('.tc-card'));
    var n = cards.length;
    if (!n) return;

    var angleStep = 360 / n;
    // radius so cards don't overlap: half card width / tan(pi/n)
    var cardW = 260;
    var radius = Math.round((cardW / 2) / Math.tan(Math.PI / n)) + 40;

    var current = 0;
    var autoTimer = null;
    var paused = false;

    function apply() {
      ring.style.transform = 'rotateY(' + (-current * angleStep) + 'deg)';
      cards.forEach(function (card, i) {
        card.classList.toggle('is-active', i === current);
      });
      var dots = document.querySelectorAll('.tc-dot');
      dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    }

    function next() { current = (current + 1) % n; apply(); }
    function prev() { current = (current - 1 + n) % n; apply(); }
    function goTo(i) { current = ((i % n) + n) % n; apply(); }

    // position each card around the ring
    cards.forEach(function (card, i) {
      card.style.transform = 'rotateY(' + (i * angleStep) + 'deg) translateZ(' + radius + 'px)';
    });

    var prevBtn = document.querySelector('.tc-prev');
    var nextBtn = document.querySelector('.tc-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); resetAuto(); });
    document.querySelectorAll('.tc-dot').forEach(function (d, i) {
      d.addEventListener('click', function () { goTo(i); resetAuto(); });
    });
    // click a side card brings it forward
    cards.forEach(function (card, i) {
      card.addEventListener('click', function () { if (i !== current) { goTo(i); resetAuto(); } });
    });

    function resetAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(function () { if (!paused) next(); }, 3500);
    }
    stage.addEventListener('mouseenter', function () { paused = true; });
    stage.addEventListener('mouseleave', function () { paused = false; });
    resetAuto();

    apply();
  })();

  (function initTeacherStack() {  /* dead code: no [data-ts-container] now, returns early */
    var container = document.querySelector('[data-ts-container]');
    if (!container) return;
    var cards = container.querySelectorAll('.ts-card');
    var n = cards.length;
    if (!n) return;

    var sectionHeight = 700;
    var topSpacing = 90;
    var bottomSpacing = 300;
    var cardHeight = 520;
    var visibleDepth = 3;
    var scaleStep = 0.05;
    var stackOffset = 16;
    var tiltAngle = 5;
    var darkenAmount = 0.3;
    var opacityFloor = 1;
    var entranceDistance = 40;
    var entranceScale = 0.5;

    var containerHeight = sectionHeight * Math.max(n - 1, 0) + topSpacing + bottomSpacing + cardHeight;
    container.style.height = containerHeight + 'px';

    cards.forEach(function (card) {
      if (!card.querySelector('.ts-darken')) {
        var d = document.createElement('div');
        d.className = 'ts-darken';
        d.setAttribute('aria-hidden', 'true');
        d.style.cssText = 'position:absolute;inset:0;border-radius:16px;background:#0A0A0A;pointer-events:none;opacity:0;';
        card.appendChild(d);
      }
    });

    function update() {
      var rect = container.getBoundingClientRect();
      var scrolled = Math.min(Math.max(-rect.top, 0), containerHeight);
      var raw = sectionHeight > 0 ? (scrolled - topSpacing) / sectionHeight : 0;
      var activeFloat = Math.min(Math.max(raw, -1), n - 1);

      cards.forEach(function (card, i) {
        var d = activeFloat - i;
        var maxDepth = Math.max(visibleDepth, 1);
        var tz;
        if (d <= -1) tz = -entranceDistance;
        else if (d >= maxDepth) tz = 0;
        else if (d <= 0) tz = -entranceDistance * (1 + d);
        else tz = 0;
        var sc;
        if (d <= -1) sc = entranceScale;
        else if (d >= maxDepth) sc = 1 - scaleStep * maxDepth;
        else if (d <= 0) sc = entranceScale + (1 - entranceScale) * (d + 1);
        else sc = 1 - scaleStep * Math.min(d, maxDepth);
        var rx;
        if (d <= 0) rx = 0;
        else rx = -tiltAngle * Math.min(d, maxDepth);
        var ty;
        if (d <= -1) ty = entranceDistance * 0.25;
        else if (d >= maxDepth) ty = stackOffset * maxDepth;
        else if (d <= 0) ty = entranceDistance * 0.25 * (1 + d);
        else ty = stackOffset * Math.min(d, maxDepth);
        var op;
        if (d <= -1) op = 0;
        else if (d <= -0.6) op = (d + 1) / 0.4;
        else if (d <= maxDepth) op = 1 - (1 - opacityFloor) * (Math.min(d, maxDepth) / maxDepth);
        else op = opacityFloor;
        op = Math.min(Math.max(op, 0), 1);
        var dark = d > 0 ? darkenAmount * Math.min(d, maxDepth) / maxDepth : 0;
        dark = Math.min(Math.max(dark, 0), 1);

        card.style.transform = 'translateZ(' + tz + 'px) translateY(' + ty + 'px) scale(' + sc + ') rotateX(' + rx + 'deg)';
        card.style.opacity = op;
        card.style.zIndex = String(n - Math.round(Math.min(Math.max(d, 0), maxDepth)));
        var darkenEl = card.querySelector('.ts-darken');
        if (darkenEl) darkenEl.style.opacity = dark;
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();
})();