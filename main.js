(() => {
  const C = window.CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  // phones often switch "reduce motion" on by themselves (battery saver), so only computers follow it
  const reduced = matchMedia('(prefers-reduced-motion: reduce) and (pointer: fine) and (min-width: 801px)').matches;
  const narrow = () => innerWidth <= 800;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => t * t * (3 - 2 * t);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const chips = (list, cls = '') => list.map((t) => `<span class="chip ${cls}">${esc(t)}</span>`).join('');
  const mouse = { x: 0, y: 0, px: -100, py: -100 };
  const G = window.gsap;
  if (G) G.registerPlugin(ScrollTrigger);

  /* ---------- content ---------- */
  document.title = `${C.name} — ${C.role}`;
  $$('[data-k]').forEach((el) => (el.textContent = C[el.dataset.k]));
  // the slash in the home-screen role is picked out in red
  $('.role').innerHTML = esc(C.role).replace(' / ', ' <i>/</i> ');
  $$('[data-logo]').forEach((el) => (el.textContent = C.name));
  $('#stats').innerHTML = C.stats.map((s) => `<div><b data-to="${s.value}">${reduced || !G ? s.value : 0}</b><b>${s.suffix || ''}</b><i></i><span>${esc(s.label)}</span></div>`).join('');
  const [lead, ...rest] = C.about.bio.join(' ').split(/(?<=\.)\s+/);
  $('#bio').innerHTML = `<p class="lead-p">${esc(lead)}</p><p>${esc(rest.join(' '))}</p><h4>Technologies</h4><div class="row">${chips(['React', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Django'])}</div>`;
  $('#about-title').innerHTML = esc(C.about.heading).replace(new RegExp(`\\b${C.about.highlight}\\b`), '<em>$&</em>');
  $('#focus').innerHTML = C.about.cards.map((c) => `<article class="glass lift mini"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></article>`).join('');
  $('#edu').innerHTML = '<h4>Education</h4>' + C.about.education.map((e) => `<div class="ev"><article class="glass lift mini"><div class="row between"><span>${esc(e.years)}</span><span class="chip red">${esc(e.status)}</span></div><h5>${esc(e.school)}</h5><p>${esc(e.program)}</p></article></div>`).join('');
  $('#skillcards').innerHTML = C.skills.map((s) => `<article class="glass lift skill"><div><h3>${esc(s.name)}</h3><p>${esc(s.tools)}</p></div>${s.level ? `<span class="chip red">${esc(s.level)}</span>` : ''}</article>`).join('');
  const icon = {
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    GitHub: '<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.900 1S18.700.650 16 2.500a13.400 13.400 0 0 0-7 0C6.300.650 5.100 1 5.100 1A5 5 0 0 0 5 4.800a5.400 5.400 0 0 0-1.500 3.700c0 5.400 3.300 6.600 6.400 7a3.400 3.400 0 0 0-.900 2.600V22"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-7m0 3a2.5 2.5 0 0 1 5 0v4"/></svg>',
  };
  const short = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const card = (ic, label, value, href, extra = '') => `<div class="c-card lift"><i>${icon[ic] || icon.mail}</i><div><small>${esc(label)}</small>${href ? `<a href="${esc(href)}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${esc(value)}</a>` : `<span>${esc(value)}</span>`}</div>${extra}</div>`;
  // phones open their mail app; computers often have none set up, so they get Gmail in a new tab
  const onPhone = matchMedia('(pointer: coarse)').matches;
  const mailUrl = (subject = '', body = '') => {
    const q = (pairs) => pairs.filter(([, v]) => v).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
    if (!onPhone) return 'https://mail.google.com/mail/?view=cm&fs=1&' + q([['to', C.email], ['su', subject], ['body', body]]);
    const rest = q([['subject', subject], ['body', body]]);
    return 'mailto:' + C.email + (rest && '?' + rest);
  };
  $('#cards').innerHTML = card('mail', 'Email', C.email, mailUrl(), '<button type="button" id="copy-mail">Copy</button>')
    + card('phone', 'Phone', C.phone, `tel:${C.phone.replace(/\s/g, '')}`, `<a class="side" href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`)
    + card('pin', 'Location', C.location)
    + C.socials.map((s) => card(s.label, s.label, short(s.url), s.url)).join('');
  $('#copy-mail').onclick = async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(C.email); b.textContent = 'Copied'; } catch { b.textContent = 'Press Ctrl+C'; getSelection().selectAllChildren(b.parentElement.querySelector('a')); }
    setTimeout(() => (b.textContent = 'Copy'), 1800);
  };
  $('#f-icons').innerHTML = [{ label: 'Email', url: mailUrl() }, ...C.socials].map((s) => `<a href="${esc(s.url)}" aria-label="${esc(s.label)}"${/^http/.test(s.url) ? ' target="_blank" rel="noopener"' : ''}>${icon[s.label] || icon.mail}</a>`).join('');
  $('[data-logo-plain]').textContent = C.name;
  $('.copy').textContent = `© ${new Date().getFullYear()} ${C.name}. All rights reserved.`;
  const tickClock = () => ($('#clock').textContent = `${C.location.split(',')[0]} · ${new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })} IST`);
  tickClock(); setInterval(tickClock, 15000);
  // the giant name: crop the drawing to the letters, so it always spans the page
  const giant = $('#giant'), word = $('#giant text');
  word.textContent = C.name.toUpperCase();
  const fit = () => { const b = word.getBBox(); if (b.width) giant.setAttribute('viewBox', `${b.x - 2} ${b.y} ${b.width + 4} ${b.height}`); };
  document.fonts.load("200px 'Anton'").then(fit, fit);

  $('#form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, d = new FormData(f), status = $('#status');
    if (!C.formEndpoint) {
      const url = mailUrl(d.get('subject') || 'Enquiry from ' + d.get('name'), d.get('message') + '\n\n' + d.get('email'));
      if (onPhone) location.href = url;
      else window.open(url, '_blank', 'noopener');
      status.textContent = (onPhone ? 'Opening your email app' : 'Opening Gmail') + ' with the message filled in.';
      return;
    }
    status.textContent = 'Sending…';
    try {
      const r = await fetch(C.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error();
      f.reset(); status.textContent = 'Message sent. Thank you.';
    } catch { status.textContent = `Could not send. Please email ${C.email}.`; }
  });

  /* ---------- loader ---------- */
  const loader = $('#loader');
  function runLoader() {
    if (reduced) return loader.remove();
    document.body.classList.add('loading');
    const words = C.loaderLine.split(' ');
    $('#loadline').innerHTML = words.map((w) => `<span class="${C.loaderGlow.includes(w.toLowerCase()) ? 'hot' : ''}">${esc(w)}</span>`).join(' ');
    const spans = $$('#loadline span'), t0 = performance.now(), dur = 2600;
    spans.forEach((s) => { s.dataset.t = s.textContent; }); // copied by the glitch layers
    (function tick(now) {
      const t = clamp((now - t0) / dur);
      $('#count').textContent = Math.round(ease(t) * 100);
      spans.forEach((s, i) => s.classList.toggle('on', t > (i + 0.5) / (spans.length + 2)));
      if (t < 1) return requestAnimationFrame(tick);
      setTimeout(() => {
        document.body.classList.remove('loading');
        const tear = Object.assign(document.createElement('div'), { id: 'tear' }); // the page breaks in like a signal fault
        tear.setAttribute('aria-hidden', 'true');
        document.body.append(tear); document.body.classList.add('glitch-in');
        setTimeout(() => { tear.remove(); document.body.classList.remove('glitch-in'); }, 600);
        loader.style.transition = 'opacity .7s'; loader.style.opacity = 0;
        setTimeout(() => loader.remove(), 1100);
        if (G) G.from('.hero-copy > *', { y: 34, opacity: 0, filter: 'blur(12px)', stagger: 0.09, duration: 0.9, ease: 'power3.out', clearProps: 'all' });
      }, 350);
    })(t0);
  }

  /* ---------- projects ---------- */
  const grid = $('#grid'), section = $('#projects'), tip = $('#tip'), modal = $('#modal');
  let srcs = [], cards = [], current = 0, progress = 0;
  function buildCards() {
    srcs = C.projects.map((p, i) => p.image || ART.preview(p.title, i, p.tags));
    grid.innerHTML = C.projects.map((p, i) => `<button class="card" aria-label="Open ${esc(p.title)}"><img src="${esc(srcs[i])}" alt=""><span><i>${String(i + 1).padStart(2, '0')}</i>${esc(p.title)}</span></button>`).join('');
    cards = $$('.card');
    cards.forEach((el, i) => {
      el.addEventListener('click', () => { show(i); modal.showModal(); tip.style.opacity = 0; });
      el.addEventListener('pointermove', (e) => { tip.textContent = C.projects[i].title; tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY + 14 + 'px'; tip.style.opacity = 1; });
      el.addEventListener('pointerleave', () => (tip.style.opacity = 0));
    });
    layout();
  }
  function picture(shot, title) {
    if (!reduced) $('#m-img').animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' });
    $('#m-img').src = shot.src; $('#m-img').alt = `${title}: ${shot.caption}`;
    $('#m-cap').textContent = shot.caption;
    $$('#m-thumbs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.src === shot.src));
  }
  // the pop-up pictures play by themselves
  let play = 0;
  function run(shots, title, k) {
    clearInterval(play);
    if (reduced || shots.length < 2) return;
    play = setInterval(() => {
      if (!modal.open) return clearInterval(play);
      picture(shots[(k = (k + 1) % shots.length)], title);
    }, 2500);
  }
  modal.addEventListener('close', () => clearInterval(play));
  function show(i) {
    current = (i + C.projects.length) % C.projects.length;
    const p = C.projects[current], shots = p.shots && p.shots.length ? p.shots : [{ src: srcs[current], caption: p.title }];
    $('#m-thumbs').innerHTML = shots.length > 1 ? shots.map((s) => `<button type="button" data-src="${esc(s.src)}" aria-label="${esc(s.caption)}"><img src="${esc(s.src)}" alt=""></button>`).join('') : '';
    $$('#m-thumbs button').forEach((b, k) => (b.onclick = () => { picture(shots[k], p.title); run(shots, p.title, k); }));
    picture(shots[0], p.title);
    run(shots, p.title, 0);
    $('#m-title').textContent = p.title; $('#m-tagline').textContent = p.tagline || ''; $('#m-text').textContent = p.text;
    $('#m-tags').innerHTML = chips(p.tags, 'red');
    $('#m-links').innerHTML = [['GitHub', p.repo], ['Live demo', p.live]].filter(([, url]) => url).map(([label, url]) => `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`).join('');
    modal.scrollTop = 0;
  }
  $('#prev').onclick = () => show(current - 1);
  $('#next').onclick = () => show(current + 1);
  $('.close').onclick = () => modal.close();
  modal.addEventListener('click', (e) => e.target === modal && modal.close());
  modal.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); });

  let landed = 0, ping = () => {}; // ping is filled in by the sound section
  const plain = () => reduced || !G || innerHeight < (narrow() ? 500 : 560);
    function layout() {
    section.classList.toggle('plain', plain());
    const next = $('#research'); // pulled up under the last row of cards, so no empty screen follows
    if (plain()) { next.style.marginTop = next.style.paddingTop = ''; return cards.forEach((el) => el.removeAttribute('style')); }
    const W = document.documentElement.clientWidth, H = innerHeight, gap = 16;
    const phone = narrow(), top = phone ? 200 : 250, avail = H - top - (phone ? 70 : 28);
    const n = cards.length, cols = phone ? 2 : n > 6 ? 4 : 3, rows = Math.ceil(n / cols);
    const cw = Math.min((Math.min(W * (phone ? 0.94 : 0.9), 1200) - (cols - 1) * gap) / cols, ((avail - (rows - 1) * gap) / rows) * (16 / 9));
    const ch = (cw * 9) / 16;
    const spare = Math.max(0, H - (top + rows * ch + (rows - 1) * gap) - 24);
    next.style.marginTop = -spare + 'px'; next.style.paddingTop = '36px';
    const p = clamp(progress / 0.9); // every card has landed before Research comes into view
    const turn = (p / 0.7) * Math.PI * 2.2; // how far the ring has rotated
    cards.forEach((el, i) => {
      // every card has a seat on a flat ring: angle 0 is the front, 180 degrees the back
      const a = turn - (i / n) * Math.PI * 2 - 0.2;
      const sin = Math.sin(a), cos = Math.cos(a), near = (cos + 1) / 2;
      // after the circle, the cards take their places strictly one after another: 01, 02, 03 ...
      const s = ease(clamp((p - 0.66 - (i / Math.max(n - 1, 1)) * 0.24) / 0.09));
      const waiting = clamp((p - 0.63) / 0.06) * (1 - s); // still in the circle while others land
      const born = ease(clamp((p + 0.015 - i * 0.02) / 0.17)); // one after another, each flies in from far behind
      let x = sin * W * 0.62 * born - W * 1.1 * (1 - born); // out of the back, from the left
      let y = H * (-0.42 + 0.56 * near) * born + H * 0.06 * (1 - born);
      let z = (-1150 + 1400 * cos) * born - 5200 * (1 - born);
      let ry = sin * 48 * born;
      const inRow = Math.min(cols, n - Math.floor(i / cols) * cols); // a short last row is centred
      const gx = (i % cols - (inRow - 1) / 2) * (cw + gap);
      const gy = top + ch / 2 + Math.floor(i / cols) * (ch + gap) - H / 2;
      z -= 1100 * waiting; y += H * 0.16 * waiting; // step back, out of the way of the grid
      x += (gx - x) * s; y += (gy - y) * s; z *= 1 - s; ry *= 1 - s;
      const w = cw + ((phone ? W * 0.42 : Math.min(W * 0.23, 420)) - cw) * (1 - s);
      const op = Math.max(Math.min(born * 2.2, 1) * (0.55 + 0.45 * near) * (1 - 0.6 * waiting), s);
      el.style.width = w + 'px';
      el.style.opacity = op;
      el.style.visibility = op ? 'visible' : 'hidden';
      el.style.pointerEvents = s > 0.9 || (born === 1 && cos > 0.5 && s === 0) ? 'auto' : 'none';
      el.style.zIndex = s > 0.5 ? 2 : 1;
      el.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${ry}deg)`;
    });
    const down = cards.filter((_, i) => p >= 0.75 + (i / Math.max(n - 1, 1)) * 0.24).length;
    if (down > landed) ping('thud');
    landed = down;
  }
  // keyboard users: jump to the settled grid so focused cards are visible
  grid.addEventListener('focusin', () => {
    if (!plain() && progress < 0.95) scrollTo({ top: section.offsetTop + section.offsetHeight - innerHeight, behavior: 'instant' });
  });

  /* ---------- internship ---------- */
  $('#interns').innerHTML = C.internships.map((n) => `<div class="ev"><article class="glass lift pad intern"><div class="row between"><div><h3>${esc(n.role)}</h3><p>${esc(n.company)}</p></div><span class="chip red">${esc(n.dates)}</span></div><ul>${n.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></article></div>`).join('');

  // the side line fills as you scroll; each diamond lights up when the line reaches it
  const steps = $$('#interns .ev');
  steps.forEach((el) => el.insertAdjacentHTML('afterbegin', '<i class="tip" aria-hidden="true"></i>'));
  function fillLine() {
    const mark = innerHeight * 0.65;
    steps.forEach((el) => {
      const r = el.getBoundingClientRect();
      const f = reduced ? 1 : clamp((mark - r.top) / (r.height + 14));
      el.style.setProperty('--fill', f);
      el.classList.toggle('lit', reduced || mark > r.top + 34);
      el.classList.toggle('now', f > 0 && f < 1);
      if (reduced) return;
      // cinematic entrance: each card swings up out of the dark, into focus, one after another
      const card = el.lastElementChild, near = clamp((innerHeight * 0.82 - r.top) / (innerHeight * 0.3)), away = (1 - near) ** 2;
      card.style.transform = away ? `perspective(1000px) translateY(${away * 110}px) rotateX(${away * 38}deg) scale(${1 - away * 0.18})` : '';
      card.style.opacity = near < 1 ? near : '';
      card.style.filter = away ? `blur(${away * 12}px)` : '';
      card.classList.toggle('played', near > 0.55);
    });
  }
  addEventListener('scroll', fillLine, { passive: true });
  addEventListener('resize', fillLine);
  fillLine();

  /* ---------- hackathons & achievements ---------- */
  const bold = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const pad2 = (v) => String(v).padStart(2, '0');
  // the year or version at the end of an event name is set apart in red italics
  const title = (t) => esc(t).replace(/(\s\S*\d\S*)$/, '<em>$1</em>');
  const allPhotos = C.achievements.flatMap((a) => a.photos);
  $('#wins').innerHTML = `<div class="win-list">${C.achievements.map((a) => `
      <article class="win">
        <div class="win-text">
          <div class="row">${chips([a.badge], 'red')}${a.date ? `<span class="win-date">${esc(a.date)}</span>` : ''}</div>
          <h3>${title(a.event)}</h3>
          ${a.subtitle ? `<p class="win-sub">${esc(a.subtitle)}</p>` : ''}
          <dl><dt>Brief</dt><dd>${esc(a.brief)}</dd><dt>Built</dt><dd><b>${esc(a.project)}</b></dd><dt>Team</dt><dd>${esc(a.team)}</dd></dl>
          <p>${bold(a.text)}</p>
          <button type="button" class="btn" data-project="${esc(a.project)}">View the project &#8594;</button>
        </div>
        <div class="win-strip">${a.photos.map((p) => `<img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy">`).join('')}</div>
      </article>`).join('')}
    </div>
    <div class="win-side">
      <div class="win-stack">${allPhotos.map((p, k) => `<figure><img src="${esc(p.src)}" alt="${esc(p.caption)}"><figcaption><b>Fig. ${pad2(k + 1)}</b> ${esc(p.caption)}</figcaption></figure>`).join('')}</div>
      <p class="win-count" aria-live="polite"></p>
    </div>`;

  $$('#wins [data-project]').forEach((b) => (b.onclick = () => {
    const i = C.projects.findIndex((p) => p.title === b.dataset.project);
    if (i >= 0 && cards[i]) cards[i].click();
  }));

  // entries scroll on the left; photos slide in from the right and pile up on the pinned stack
  const entries = $$('#wins .win'), shots = $$('.win-stack figure');
  const stacked = () => !reduced && !narrow() && innerHeight >= 600;
  function slideWins() {
    const on = stacked();
    $('#wins').classList.toggle('stacked', on);
    entries.forEach((el, i) => (el.style.minHeight = on ? Math.max(1, C.achievements[i].photos.length * 0.5) * innerHeight + 'px' : ''));
    if (!on) return entries.forEach((el) => { el.classList.add('active'); el.firstElementChild.style.translate = ''; });
    // how far each entry has arrived: 0 below the screen, 1 once it is well in view
    const arrived = entries.map((el) => ease(clamp((innerHeight * 0.9 - el.getBoundingClientRect().top) / (innerHeight * 0.45))));
    entries.forEach((el, i) => (el.firstElementChild.style.translate = `${(arrived[i] - 1) * 115}% 0`)); // words from the left
    const line = innerHeight * 0.55;
    let t = 0, active = 0, first = 0;
    entries.forEach((el, i) => {
      const r = el.getBoundingClientRect(), n = C.achievements[i].photos.length;
      if (r.top <= line) { active = i; t = first + clamp((line - r.top) / r.height) * n; }
      first += n;
    });
    entries.forEach((el, i) => el.classList.toggle('active', i === active));
    const top = clamp(Math.floor(t + 0.5), 0, shots.length - 1);
    shots.forEach((el, k) => {
      const arrive = k === 0 ? arrived[0] : ease(clamp((t - k + 0.75) / 0.75)); // photos from the right
      const under = top - k; // how many photos have landed on top of this one
      const tilt = [-1.5, 3, -4, 2.5][k % 4];
      el.style.transform = `translateX(${(1 - arrive) * 120}%) rotate(${tilt + (1 - arrive) * 10}deg)`;
      el.style.opacity = under > 3 || arrive === 0 ? 0 : 1;
      el.setAttribute('aria-hidden', k !== top);
    });
    $('.win-count').innerHTML = `<b>${pad2(top + 1)}</b> / ${pad2(shots.length)}`;
  }
  addEventListener('scroll', slideWins, { passive: true });
  addEventListener('resize', slideWins);
  slideWins();

  /* ---------- research ---------- */
  const R = C.research;
  $('#paper').innerHTML = `
    <div class="row between p-top"><div class="row">${chips([R.number], 'red')}${chips(R.meta)}</div><span class="p-status">${esc(R.status)}</span></div>
    <p class="p-ref">${esc(R.reference)}</p>
    <h3 class="p-title">${esc(R.title)}</h3>
    <p class="p-authors">${R.authors.map((a) => (a.highlight ? `<b>${esc(a.name)}</b>` : esc(a.name))).join(', ')}<span>${esc(R.affiliation)}</span></p>
    <div id="conf">
      <div class="conf-stage">
        <div>
          <h4>At the conference</h4>
          <div class="conf-row">
            <div class="conf-line">${R.photos.map((s, i) => `<button type="button" aria-label="Photo ${i + 1}: ${esc(s.caption)}"></button>`).join('')}</div>
            <div class="conf-frame">
              ${R.photos.map((s, i) => `<figure><img src="${esc(s.src)}" alt="${esc(s.caption)}"><figcaption><b>Fig. ${String(i + 1).padStart(2, '0')}</b> ${esc(s.caption)}</figcaption></figure>`).join('')}
              <button type="button" id="p-prev" aria-label="Previous photo">&#8249;</button>
              <button type="button" id="p-next" aria-label="Next photo">&#8250;</button>
            </div>
          </div>
          <p class="conf-cap"><b id="p-count"></b><span id="p-cap"></span></p>
        </div>
        <div class="conf-text"><p>${esc(R.description)}</p><div class="row">${chips(R.tech)}</div></div>
      </div>
    </div>
    <div class="p-grid">
      <div><h4>Abstract</h4><p>${esc(R.abstract)}</p></div>
      <div><h4>Contributions</h4><ol class="contrib">${R.contributions.map((c, k) => `<li><i>${String(k + 1).padStart(2, '0')}</i>${esc(c)}</li>`).join('')}</ol></div>
    </div>
    <figure class="p-figure"><img src="${esc(R.figure.src)}" alt="${esc(R.figure.alt)}"><figcaption>${esc(R.figure.caption)}</figcaption></figure>
  `;
  const marks = $$('.conf-line button'), conf = $('#conf');
  let shown = -1;
  const cards5 = $$('.conf-frame figure');
  cards5.forEach((f) => { // each frame takes the shape of its photo
    const img = f.querySelector('img'), shape = () => f.style.setProperty('--ar', img.naturalWidth / img.naturalHeight);
    if (img.complete && img.naturalWidth) shape(); else img.addEventListener('load', shape, { once: true });
  });
  function photo(i) {
    i = clamp(i, 0, R.photos.length - 1);
    if (i === shown) return;
    shown = i;
    const s = R.photos[i];
    // cards pile up; each one flies in from the left or the right in turn
    cards5.forEach((f, k) => {
      const side = k % 2 ? 1 : -1, depth = i - k;
      f.style.transform = depth < 0 ? `translateX(${side * 90}%) rotate(${side * 14}deg)` : `translateY(${-Math.min(depth, 3) * 5}px) rotate(${depth ? side * 3.5 : side * 1}deg)`;
      f.style.opacity = depth < 0 || depth > 3 ? 0 : 1;
    });
    $('#p-cap').textContent = s.caption;
    $('#p-count').textContent = `${i + 1} / ${R.photos.length}`;
    marks.forEach((b, k) => { b.setAttribute('aria-current', k === i); b.classList.toggle('done', k < i); });
    $('#p-prev').disabled = i === 0;
    $('#p-next').disabled = i === R.photos.length - 1;
  }
  // wide screens hold the gallery still and let scrolling move from photo to photo
  const held = () => !reduced && innerHeight >= (narrow() ? 540 : 640);
  const above = () => (narrow() ? $('.conf-text').offsetHeight + 24 : 0); // phones show the text first
  const confTop = () => conf.getBoundingClientRect().top + scrollY + above() - (narrow() ? 76 : 90);
  const confSpan = () => conf.offsetHeight - above() - $(narrow() ? '.conf-stage>div:first-child' : '.conf-stage').offsetHeight;
  function goPhoto(i) {
    if (!held()) return photo(i);
    const k = clamp(i, 0, R.photos.length - 1);
    scrollTo({ top: confTop() + (confSpan() * (k + 0.5)) / R.photos.length, behavior: 'smooth' });
  }
  function onConf() {
    conf.classList.toggle('pin', held());
    if (held()) photo(Math.floor(clamp((scrollY - confTop()) / confSpan(), 0, 0.999) * R.photos.length));
  }
  marks.forEach((b, i) => (b.onclick = () => goPhoto(i)));
  // on very short screens scrolling does not move the photos, so a tap does
  $('.conf-frame').addEventListener('click', () => { if (!held()) photo((shown + 1) % R.photos.length); });
  $('#p-prev').onclick = () => goPhoto(shown - 1);
  $('#p-next').onclick = () => goPhoto(shown + 1);
  addEventListener('scroll', onConf, { passive: true });
  addEventListener('resize', onConf);
  photo(0);
  onConf();

  // the paper comes forward from the back as it scrolls into view
  const paperParts = $$('#paper .p-top, #paper .p-status, #paper .p-ref, #paper .p-title, #paper .p-authors, #paper .p-grid>div, #paper .p-figure');
  function comeForward() {
    if (reduced) return;
    const sheet = $('#paper'), top = sheet.getBoundingClientRect().top;
    paperParts.forEach((el) => {
      // layout position, so the movement itself does not change the reading
      let y = 0;
      for (let n = el; n && n !== sheet; n = n.offsetParent === sheet.offsetParent ? null : n.offsetParent) y = n.offsetParent === sheet.offsetParent ? n.offsetTop - sheet.offsetTop : y + n.offsetTop;
      const near = clamp((innerHeight * 0.98 - (top + y)) / (innerHeight * 0.4));
      el.style.transform = near < 1 ? `perspective(900px) translateZ(${(near - 1) * 700}px)` : '';
      el.style.opacity = near < 1 ? near : '';
    });
  }
  // the project description and its tags come in from the right
  function fromRight() {
    if (reduced) return;
    const top = $('#conf').getBoundingClientRect().top;
    $$('.conf-text>*').forEach((el, i) => {
      const near = clamp((innerHeight * (0.9 - i * 0.14) - top) / (innerHeight * 0.45));
      el.style.transform = near < 1 ? `translateX(${(1 - near) * 70}vw)` : '';
      el.style.opacity = near < 1 ? near : '';
    });
  }
  addEventListener('scroll', fromRight, { passive: true });
  addEventListener('resize', fromRight);
  fromRight();
  addEventListener('scroll', comeForward, { passive: true });
  addEventListener('resize', comeForward);
  comeForward();

  /* ---------- about: moments ---------- */
  const moments = C.about.moments, block = $('#moments'), pad = (v) => String(v).padStart(2, '0');
  let moment = -1;
  $('#m-stack').innerHTML = moments.map((m, i) => `<figure><img src="${esc(m.src)}" alt="${esc(m.alt)}" style="object-position:${esc(m.position)}"><figcaption><b>Fig. ${pad(i + 1)}</b> ${esc(m.caption)}</figcaption></figure>`).join('');
  const figures = $$('#m-stack figure');
  // pin the block and let scrolling turn the photos, on phones as well
  const pinned = () => !reduced && innerHeight >= (narrow() ? 540 : 640);
  function showMoment(i) {
    i = clamp(i, 0, moments.length - 1);
    if (i === moment) return;
    moment = i;
    figures.forEach((el, k) => {
      const d = k - i; // 0 = on top, positive = waiting behind, negative = already seen
      // a finished photo stays above the pile while it flies off
      el.style.zIndex = d < 0 ? moments.length * 2 + d : moments.length - d;
      el.classList.toggle('gone', d < 0);
      const side = k % 2 ? -1 : 1; // 1st leaves to the right, 2nd to the left, and so on
      el.style.opacity = d < 0 ? 0 : 1;
      el.style.transform = d < 0 ? `translate(${side * 85}%,4%) rotate(${side * 14}deg)` : `translate(${-d * 14}px,${-d * 10}px) rotate(${d ? -d * 2.5 : 1}deg)`;
      el.setAttribute('aria-hidden', d !== 0);
    });
    const m = moments[i];
    $('#m-num').textContent = `Project / ${pad(i + 1)}`;
    $('#m-name').textContent = m.title;
    $('#m-desc').textContent = m.description;
    $('#m-count').textContent = `${pad(i + 1)} / ${pad(moments.length)}`;
    $('#m-prev').disabled = i === 0;
    $('#m-next').disabled = i === moments.length - 1;
  }
  const span = () => block.offsetHeight - innerHeight;
  const blockTop = () => block.getBoundingClientRect().top + scrollY;
  function goMoment(i) {
    if (!pinned()) return showMoment(i);
    const k = clamp(i, 0, moments.length - 1);
    scrollTo({ top: blockTop() + (span() * (k + 0.5)) / moments.length, behavior: 'smooth' });
  }
  // the curved wall: every other photo from the site as a screen around the big one
  const seats = [ // angle (degrees from centre), height (share of the screen from its middle), size
    [-66, -0.25, 1.15], [66, -0.25, 1.15], [-74, 0.03, 1.1], [74, 0.03, 1.1], [-58, 0.28, 1.1], [58, 0.28, 1.1],
    [-42, 0.06, 0.9], [42, 0.06, 0.9], [-25, 0.08, 0.8], [25, 0.08, 0.8], [-9, 0.09, 0.72], [9, 0.09, 0.72], [-39, -0.23, 1], [39, -0.23, 1],
  ];
  const pool = [...C.research.photos, ...C.achievements.flatMap((a) => a.photos), ...moments];
  const panels = [...new Map(pool.map((x) => [x.src, x])).values()].slice(0, seats.length);
  const wall = Object.assign(document.createElement('div'), { className: 'wall' });
  wall.setAttribute('aria-hidden', 'true');
  wall.innerHTML = '<div class="floor"><i></i><i></i><i></i></div>'
    + panels.map((x) => `<figure><img src="${esc(x.src)}" alt="" loading="lazy"><figcaption>${esc(x.caption)}</figcaption></figure>`).join('')
    + '<img class="walker" src="images/dinesh-back.webp" alt="">'
    + '<p class="side l">Build<br>Present<br>Compete</p><p class="side r">Scroll<br>Explore<br>Moments</p>';
  $('.m-stage').prepend(wall);
  const screens = [...wall.querySelectorAll('figure')];
  // phones: two rows of screens that never stop moving, and hurry along with the scroll
  function belt(el, i, W, H) {
    const row = i % 2, step = 106, total = step * Math.ceil(seats.length / 2);
    const travel = (performance.now() * 0.03 + scrollY * 0.4) * (row ? 1 : -1);
    const x = ((((Math.floor(i / 2) * step + row * 53 + travel) % total) + total) % total) - total / 2;
    const near = Math.min(1, Math.abs(x) / (W / 2));
    const y = (row ? H * 0.595 : 94 + H * 0.31 + 36) - H / 2;
    el.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${near * 40 - 60}px) rotateY(${(-x / W) * 50}deg)`;
  }
  let running = false;
  function run() {
    if (!running) return;
    if (narrow() && pinned() && !document.hidden) turnWall();
    requestAnimationFrame(run);
  }
  new IntersectionObserver(([e]) => {
    const was = running;
    running = e.isIntersecting;
    if (running && !was) run();
  }).observe(block);
  function turnWall() {
    const W = document.documentElement.clientWidth, H = innerHeight;
    const drift = (clamp((scrollY - blockTop()) / span()) - 0.5) * 26;
    screens.forEach((el, i) => {
      if (narrow()) return belt(el, i, W, H);
      const [angle, y, size] = seats[i];
      const turn = angle + drift * (y < -0.1 || y > 0.2 ? 1 : -1), a = (turn * Math.PI) / 180; // the rows travel opposite ways
      el.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * W * 0.47}px,${y * H}px,${(1 - Math.cos(a)) * 420 - 220}px) rotateY(${-turn * 0.8}deg) scale(${size})`;
    });
  }
  function onMoments() {
    block.classList.toggle('pin', pinned());
    if (pinned()) turnWall();
    if (pinned()) showMoment(Math.floor(clamp((scrollY - blockTop()) / span(), 0, 0.999) * moments.length));
  }
  $('#m-prev').onclick = () => goMoment(moment - 1);
  $('#m-next').onclick = () => goMoment(moment + 1);
  addEventListener('scroll', onMoments, { passive: true });
  addEventListener('resize', onMoments);
  showMoment(0);
  onMoments();

  /* ---------- hero glass shards ---------- */
  let explode = 0;
  async function shards() {
    const canvas = $('#shards');
    const [art, me] = await Promise.all([ART.hero(C, narrow()), ART.person(C)]);
    const fallback = () => {
      if (me) { const h = 1000, w = (me.width * h) / me.height; art.getContext('2d').drawImage(me, 1260 - w / 2, 1080 - h, w, h); }
      canvas.style.background = `url(${art.toDataURL('image/jpeg')}) 70% center/cover`;
    };
    if (!window.THREE) return fallback();
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return fallback(); }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 1, 20000), group = new THREE.Group();
    scene.add(group, new THREE.AmbientLight(0xffffff, 0.45));
    const key = new THREE.DirectionalLight(0xffffff, 0.7); key.position.set(-1, 1, 1.4);
    const rim = new THREE.DirectionalLight(0xff2a3b, 1.6); rim.position.set(1, -0.4, 0.5);
    scene.add(key, rim);
    const tex = new THREE.CanvasTexture(art);
    tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 8;
    // five pieces in panel coordinates (x right, y down) meeting in an X behind the portrait
    const cells = [
      [[0, 0], [0.2, 0], [0.41, 0.6], [0.36, 1], [0, 1]],
      [[0.2, 0], [0.5, 0], [0.65, 0.45], [0.41, 0.6]],
      [[0.5, 0], [0.81, 0], [0.65, 0.45]],
      [[0.41, 0.6], [0.65, 0.45], [0.82, 1], [0.36, 1]],
      [[0.81, 0], [1, 0], [1, 1], [0.82, 1], [0.65, 0.45]],
    ];
    let meshes = [], W = 0, H = 0;

    function rounded(pts, r) {
      const s = new THREE.Shape(), n = pts.length;
      const toward = (a, b) => a.clone().add(b.clone().sub(a).setLength(Math.min(r, a.distanceTo(b) / 3)));
      pts.forEach((p, i) => {
        const inP = toward(p, pts[(i + n - 1) % n]), outP = toward(p, pts[(i + 1) % n]);
        i ? s.lineTo(inP.x, inP.y) : s.moveTo(inP.x, inP.y);
        s.quadraticCurveTo(p.x, p.y, outP.x, outP.y);
      });
      s.closePath();
      return s;
    }

    // shrink a convex outline by d pixels so neighbouring pieces keep an even gap
    function inset(pts, d) {
      const n = pts.length, mid = pts.reduce((a, p) => a.add(p), new THREE.Vector2()).divideScalar(n);
      const lines = pts.map((p, i) => {
        const dir = pts[(i + 1) % n].clone().sub(p).normalize(), nor = new THREE.Vector2(-dir.y, dir.x);
        if (nor.dot(mid.clone().sub(p)) < 0) nor.negate();
        return { p: p.clone().addScaledVector(nor, d), dir };
      });
      return lines.map((b, i) => {
        const a = lines[(i + n - 1) % n], cross = a.dir.x * b.dir.y - a.dir.y * b.dir.x;
        const t = ((b.p.x - a.p.x) * b.dir.y - (b.p.y - a.p.y) * b.dir.x) / cross;
        return a.p.clone().addScaledVector(a.dir, t);
      });
    }

    let person = null;
    if (me) {
      const map = new THREE.CanvasTexture(me);
      map.encoding = THREE.sRGBEncoding; map.anisotropy = 8;
      person = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false }));
      person.renderOrder = 1; // always in front of the glass, so no cut crosses the face
      group.add(person);
    }

    function build() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.position.z = H / 2 / Math.tan((camera.fov * Math.PI) / 360); // 1 unit = 1px at z=0
      camera.updateProjectionMatrix();
      meshes.forEach((m) => { group.remove(m); m.geometry.dispose(); });
      const pw = W * 0.96, ph = H * (narrow() ? 0.82 : 0.82), gap = narrow() ? 5 : 10;
      const cy = narrow() ? H * 0.06 : -H * 0.02;
      if (person) {
        const h = ph * (narrow() ? 0.86 : 0.97), w = (h * me.width) / me.height;
        person.scale.set(w, h, 1);
        person.userData = { x: narrow() ? 0 : pw * 0.15, y: cy - ph / 2 + h / 2 + (narrow() ? ph * 0.12 : 0) };
        person.position.set(person.userData.x, person.userData.y, 20);
      }
      // cover-fit the 16:9 image on the panel
      const s = Math.max(pw / 1920, ph / 1080), iw = 1920 * s, ih = 1080 * s;
      const face = new THREE.MeshBasicMaterial({ map: tex }); // true photo colours
      const edge = new THREE.MeshPhysicalMaterial({ color: 0x7a0f16, emissive: 0xff1f30, emissiveIntensity: 0.55, roughness: 0.18, metalness: 0.5, clearcoat: 1 });
      meshes = cells.map((cell, i) => {
        // on phones the X moves to the middle, where the portrait is
        const flat = cell.map(([u, v]) => {
          const k = narrow() && u > 0 && u < 1 ? u - 0.15 : u;
          return new THREE.Vector2(-pw / 2 + k * pw, ph / 2 - v * ph);
        });
        const cx = flat.reduce((a, p) => a + p.x, 0) / flat.length;
        const pts = inset(flat.map((p) => new THREE.Vector2(p.x - cx, p.y)), gap / 2);
        const geo = new THREE.ExtrudeGeometry(rounded(pts, 18), { depth: 16, bevelThickness: 5, bevelSize: 4, bevelOffset: -4, bevelSegments: 3, curveSegments: 8 });
        const pos = geo.attributes.position, uv = geo.attributes.uv;
        for (let k = 0; k < pos.count; k++) uv.setXY(k, (pos.getX(k) + cx) / iw + 0.5, pos.getY(k) / ih + 0.5);
        const m = new THREE.Mesh(geo, [face, edge]);
        m.userData = { home: new THREE.Vector3(cx, cy, -16), off: new THREE.Vector2(), vel: new THREE.Vector2(), dir: i - 2 };
        m.position.copy(m.userData.home); // needed when the animation loop is off (reduced motion)
        group.add(m);
        return m;
      });
    }
    build();

    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    let drag = null, visible = true;
    const pick = (e) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.intersectObjects(meshes)[0];
    };
    canvas.addEventListener('pointerdown', (e) => {
      const hit = pick(e);
      if (!hit) return;
      drag = { m: hit.object, x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.m.userData.off.set(e.clientX - drag.x, drag.y - e.clientY);
      drag.m.userData.vel.set(0, 0);
    });
    const drop = () => { drag = null; canvas.style.cursor = 'grab'; };
    canvas.addEventListener('pointerup', drop);
    canvas.addEventListener('pointercancel', drop);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
    let timer, lastW = innerWidth;
    addEventListener('resize', () => {
      clearTimeout(timer);
      // ignore mobile address-bar height changes
      timer = setTimeout(() => { if (!narrow() || innerWidth !== lastW) { lastW = innerWidth; build(); if (reduced) renderer.render(scene, camera); } }, 150);
    });

    if (reduced) return renderer.render(scene, camera);
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      group.rotation.y += (mouse.x * 0.09 - group.rotation.y) * 0.06;
      group.rotation.x += (mouse.y * 0.06 - group.rotation.x) * 0.06;
      const e = ease(explode);
      meshes.forEach((m) => {
        const u = m.userData;
        if (!drag || drag.m !== m) { // damped spring back home
          u.vel.addScaledVector(u.off, -0.09).multiplyScalar(0.84);
          u.off.add(u.vel);
        }
        const lifted = drag && drag.m === m ? 70 : 0;
        m.position.set(u.home.x + u.off.x + e * u.dir * W * 0.22, u.home.y + u.off.y + e * (Math.abs(u.dir) - 1) * H * 0.3, u.home.z + lifted + e * (260 - Math.abs(u.dir) * 90));
        m.rotation.set(e * u.dir * 0.35 + mouse.y * 0.03 * u.dir, e * u.dir * 0.9 + mouse.x * 0.025 * u.dir + u.off.x * 0.0008, -e * u.dir * 0.22);
      });
      if (person) {
        person.position.set(person.userData.x + mouse.x * 14, person.userData.y + e * H * 0.12, 20 + e * 140);
        person.material.opacity = 1 - e * 0.85;
      }
      renderer.render(scene, camera);
    })();
  }

  /* ---------- background particles, spark trail, ripple ---------- */
  const bg = $('#particles'), fx = $('#sparks'), bgx = bg.getContext('2d'), fxx = fx.getContext('2d');
  let dots = [], sparks = [], bolts = [], trail = [];
  // a lightning line: keep splitting each segment and knocking the middle sideways
  function jag(a, b, rough) {
    let pts = [a, b];
    for (let level = 0; level < 5; level++, rough *= 0.55) {
      const next = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i - 1], q = pts[i], len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, off = (Math.random() - 0.5) * rough * len;
        next.push([(p[0] + q[0]) / 2 - ((q[1] - p[1]) / len) * off, (p[1] + q[1]) / 2 + ((q[0] - p[0]) / len) * off], q);
      }
      pts = next;
    }
    return pts;
  }
  function strike(x, y) {
    trail.push([x, y]);
    if (trail.length > 6) trail.shift();
    const from = trail[0];
    if (Math.hypot(x - from[0], y - from[1]) < 40) return;
    const main = jag(from, [x, y], 0.55), arms = [];
    for (let k = 0; k < 0; k++) { // no side branches forking off the main bolt
      const root = main[4 + (Math.random() * (main.length - 8) | 0)];
      const a = Math.atan2(y - from[1], x - from[0]) + (Math.random() < 0.5 ? 1 : -1) * (0.5 + Math.random()), len = 14 + Math.random() * 28;
      arms.push(jag(root, [root[0] + Math.cos(a) * len, root[1] + Math.sin(a) * len], 0.6));
    }
    bolts.push({ main, arms, life: 1 });
    if (bolts.length > 2) bolts.shift();
  }
  // one pre-drawn glowing ember, reused at many sizes
  const glow = document.createElement('canvas');
  glow.width = glow.height = 64;
  {
    const g = glow.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, '#ffb0a8'); gr.addColorStop(0.1, '#ff5a60'); gr.addColorStop(0.18, '#ff2a3b'); gr.addColorStop(0.3, 'rgba(255,42,59,.35)'); gr.addColorStop(1, 'rgba(255,42,59,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }
  function sizeCanvases() {
    [bg, fx].forEach((c) => { c.width = innerWidth; c.height = innerHeight; });
    const total = narrow() ? 340 : 850;
    dots = Array.from({ length: total }, (_, i) => {
      // mostly fine dust, some embers, a handful of big soft orbs
      const kind = i % 70 === 0 ? 2 : i % 9 === 0 ? 1 : 0;
      const size = kind === 2 ? 48 + Math.random() * 52 : kind === 1 ? 15 + Math.random() * 15 : 2.5 + Math.random() * 5;
      // x, y spread around the screen centre; z is depth (1 = far, 0 = at the viewer)
      return { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), size, p: Math.random() * 7 };
    });
  }
  let zoom = scrollY; // eases toward the scroll position so the flight glides
  function ambient(t) {
    bgx.clearRect(0, 0, bg.width, bg.height);
    bgx.globalCompositeOperation = 'lighter';
    zoom += (scrollY - zoom) * 0.08;
    const W = bg.width, H = bg.height;
    dots.forEach((d) => {
      // scrolling down (plus a slow idle drift) brings every ember closer, then recycles it to the back
      const z = (((d.z - zoom * 0.00045 - t * 0.000012) % 1) + 1) % 1;
      const k = 1 / (0.3 + z * 1.3); // perspective: near = bigger and further from the centre
      const x = W / 2 + (d.x * W * 0.55 + Math.sin(t / 3000 + d.p) * 18 + mouse.x * 30) * k;
      const y = H / 2 + (d.y * H * 0.55 + Math.cos(t / 3600 + d.p) * 12 - mouse.y * 20) * k;
      const size = d.size * k;
      if (x < -size || x > W + size || y < -size || y > H + size) return;
      const fade = clamp((1 - z) * 5) * clamp(z * 7); // no popping at either end
      bgx.globalAlpha = fade * (0.8 + 0.2 * Math.sin(t / 600 + d.p * 3));
      bgx.drawImage(glow, x - size / 2, y - size / 2, size, size);
    });
    fxx.clearRect(0, 0, fx.width, fx.height);
    fxx.globalCompositeOperation = 'lighter';
    fxx.lineCap = 'round';
    bolts = bolts.filter((b) => (b.life -= 0.13) > 0);
    bolts.forEach((b) => {
      const a = b.life * (0.35 + Math.random() * 0.2); // a faint flicker
      const draw = (pts, width) => {
        fxx.beginPath(); pts.forEach(([x, y]) => fxx.lineTo(x, y));
        fxx.strokeStyle = `rgba(255,20,45,${a * 0.28})`; fxx.lineWidth = width * 5; fxx.stroke(); // glow
        fxx.strokeStyle = `rgba(255,45,60,${a})`; fxx.lineWidth = width * 1.6; fxx.stroke();
        fxx.strokeStyle = `rgba(255,225,225,${a})`; fxx.lineWidth = width * 0.5; fxx.stroke();       // white-hot core
      };
      draw(b.main, 1.1);
      b.arms.forEach((arm) => draw(arm, 0.6));
    });
    sparks = sparks.filter((s) => (s.life -= 0.03) > 0);
    sparks.forEach((s) => {
      s.x += s.vx; s.y += s.vy; s.vx *= 0.95; s.vy = s.vy * 0.95 + 0.06;
      fxx.strokeStyle = s.hot ? `rgba(255,225,225,${s.life})` : `rgba(255,${30 + s.life * 40 | 0},50,${s.life})`;
      fxx.lineWidth = 0.6 + s.life * 1.6;
      fxx.beginPath(); fxx.moveTo(s.x, s.y); fxx.lineTo(s.x - s.vx * 4, s.y - s.vy * 4); fxx.stroke();
    });
    if (!reduced) requestAnimationFrame(ambient);
  }
  addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1;
    if (e.pointerType === 'mouse' && !reduced && Math.hypot(e.clientX - mouse.px, e.clientY - mouse.py) > 6) {
      // streaks fly out around the direction the cursor is moving
      const dir = Math.atan2(e.clientY - mouse.py, e.clientX - mouse.px);
      for (let k = 0; k < 0; k++) { // flying dashes switched off
        const a = dir + Math.PI + (Math.random() - 0.5) * 2.2, v = 1.5 + Math.random() * 4.5;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5 + Math.random() * 0.5, hot: Math.random() < 0.2 });
      }
      strike(e.clientX, e.clientY);
      mouse.px = e.clientX; mouse.py = e.clientY;
    }
  });
  const touch = (e) => {
    const t = e.touches[0];
    if (reduced || Math.hypot(t.clientX - mouse.px, t.clientY - mouse.py) <= 6) return;
    if (e.type === 'touchmove') { strike(t.clientX, t.clientY); ping('zap'); }
    mouse.px = t.clientX; mouse.py = t.clientY;
  };
  addEventListener('touchstart', touch, { passive: true });
  addEventListener('touchmove', touch, { passive: true });
  addEventListener('click', (e) => {
    if (reduced || e.target.closest('a,button,input,textarea,label,canvas,dialog,.glass')) return;
    const r = document.createElement('div');
    r.className = 'ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.append(r); setTimeout(() => r.remove(), 1100);
  });
  $('#stats').addEventListener('pointermove', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px');
    e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px');
  });

  /* ---------- nav + hanging frame ---------- */
  const nav = $('#nav'), hang = $('#hang');
  let angle = 0, spin = 0, lastY = scrollY;
  const onScroll = () => nav.classList.toggle('small', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  hang.addEventListener('pointermove', (e) => (spin += clamp(e.movementX, -20, 20) * 0.012));
  function swing() {
    const dy = scrollY - lastY; lastY = scrollY;
    spin += clamp(dy, -60, 60) * 0.004;
    spin += -angle * 0.012; spin *= 0.975; // gravity + air drag
    angle = clamp(angle + spin, -11, 11);
    hang.style.rotate = angle + 'deg';
    requestAnimationFrame(swing);
  }

  /* ---------- scroll animation ---------- */
  function motion() {
    if (reduced || !G) return;
    // ScrollTrigger jumps to the top to measure. Make the browser drop smooth scrolling first,
    // or it measures mid-glide and the animations lose their place after a window resize.
    ScrollTrigger.addEventListener('refreshInit', () => {
      const root = document.documentElement;
      root.style.scrollBehavior = 'auto';
      getComputedStyle(root).getPropertyValue('scroll-behavior'); // apply it now
    });
    const from ={ y: 46, opacity: 0, filter: 'blur(12px)', duration: 0.9, clearProps: 'transform,opacity,filter' };
    $$('.reveal').forEach((el) => G.from(el, { ...from, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    $$('.stagger').forEach((el) => G.from(el.children, { ...from, stagger: 0.08, ease: 'back.out(1.3)', scrollTrigger: { trigger: el, start: 'top 85%' } }));
    if (narrow()) $$('.win-text').forEach((el) => G.from(el, { x: -innerWidth, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    if (narrow()) $$('.win-strip').forEach((el) => G.from(el, { x: innerWidth, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    ScrollTrigger.create({ trigger: '#home', start: 'top top', end: 'bottom top', onUpdate: (s) => (explode = s.progress) });
    ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { progress = s.progress; layout(); } });
    $$('#stats b[data-to]').forEach((el) => {
      const o = { v: 0 };
      G.to(o, { v: +el.dataset.to, ease: 'none', scrollTrigger: { trigger: '#stats', start: 'top 92%', end: 'top 35%', scrub: 0.4 }, onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
  }

  runLoader();
  sizeCanvases(); ambient(0);
  addEventListener('resize', () => { sizeCanvases(); if (reduced) ambient(0); layout(); });
  if (C.about.photo) {
    const img = Object.assign(new Image(), { src: C.about.photo, alt: `Portrait of ${C.name}` });
    img.onload = () => window.ScrollTrigger && ScrollTrigger.refresh();
    $('#portrait').replaceWith(img);
  } else ART.portrait(C, $('#portrait'));
  shards();
  if (!reduced) swing();
  onScroll();
  const fonts = document.fonts ? Promise.race([Promise.all(['500', '700'].map((w) => document.fonts.load(`${w} 40px 'General Sans'`))), new Promise((r) => setTimeout(r, 4000))]) : Promise.resolve();
  fonts.finally(() => { buildCards(); motion(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });

  /* nav glow + cursor ring */
  // light up the menu item for the section on screen
  const links = $$('#nav nav a');
  function spy() {
    let on = null;
    links.forEach((a) => { if ($(a.getAttribute('href')).getBoundingClientRect().top <= innerHeight * 0.45) on = a; });
    links.forEach((a) => (a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', spy);
  spy();

  // a glowing ring trails the mouse, with a dot on the exact position
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    const ring = Object.assign(document.createElement('div'), { id: 'ring' });
    const dot = Object.assign(document.createElement('div'), { id: 'dot' });
    [ring, dot].forEach((el) => el.setAttribute('aria-hidden', 'true'));
    document.body.append(ring, dot);
    let x = 0, y = 0, rx = 0, ry = 0, seen = false;
    addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      if (!seen) { rx = x; ry = y; seen = true; }
      document.body.classList.add('ringed');
      ring.classList.toggle('big', !!e.target.closest('a,button'));
      dot.style.translate = x + 'px ' + y + 'px';
    });
    document.documentElement.addEventListener('pointerleave', () => document.body.classList.remove('ringed'));
    (function follow() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.translate = rx + 'px ' + ry + 'px';
      requestAnimationFrame(follow);
    })();
  }

  /* sticky strands */
  // bring the mouse near the black button: it leans over and glossy threads stretch out to the cursor
  const ink = $('.btn.ink');
  if (ink && !reduced) {
    const web = Object.assign(document.createElement('canvas'), { id: 'web' });
    web.setAttribute('aria-hidden', 'true');
    document.body.append(web);
    const g = web.getContext('2d');
    const sizeWeb = () => { web.width = innerWidth; web.height = innerHeight; };
    sizeWeb();
    addEventListener('resize', sizeWeb);
    const REACH = 150;
    let mx = -999, my = -999, pull = 0, lx = 0, ly = 0, tx = 0, ty = 0, vx = 0, vy = 0, drawn = false;
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; });
    const finger = (e) => { mx = e.touches[0].clientX; my = e.touches[0].clientY; };
    addEventListener('touchstart', finger, { passive: true });
    addEventListener('touchmove', finger, { passive: true });
    addEventListener('touchend', () => { mx = my = -999; });
    (function weave(now) {
      requestAnimationFrame(weave);
      const r = ink.getBoundingClientRect();
      // measure from where the button rests, not from where it has leaned to
      const cx = r.left + r.width / 2 - lx, cy = r.top + r.height / 2 - ly, half = (r.width - r.height) / 2, rad = r.height / 2;
      const gap = Math.hypot(mx - clamp(mx, cx - half, cx + half), my - cy) - rad; // distance to the pill's edge
      pull += ((gap < REACH ? 1 - Math.max(gap, 0) / REACH : 0) - pull) * 0.18;
      lx += (clamp((mx - cx) * 0.22, -18, 18) * (pull > 0.01 ? 1 : 0) - lx) * 0.15;
      ly += (clamp((my - cy) * 0.3, -14, 14) * (pull > 0.01 ? 1 : 0) - ly) * 0.15;
      ink.style.translate = pull > 0.01 ? lx + 'px ' + ly + 'px' : '';
      // the tip of the threads springs after the cursor
      vx = (vx + (mx - tx) * 0.16) * 0.7; vy = (vy + (my - ty) * 0.16) * 0.7;
      tx += vx; ty += vy;
      if (drawn) g.clearRect(0, 0, web.width, web.height);
      drawn = false;
      if (pull < 0.03 || gap < 4 || gap > REACH) { if (pull < 0.03) { tx = mx; ty = my; } return; }
      drawn = true;
      const bx = cx + lx, by = cy + ly;
      // outline of the pill, as a point for any angle
      const edge = (a) => { const c = Math.cos(a), s = Math.sin(a); return [bx + Math.sign(c) * half * Math.min(1, Math.abs(c) * 1.6) + c * rad * 0.9, by + s * rad * 0.9]; };
      const aim = Math.atan2(ty - by, tx - bx);
      g.lineCap = 'round';
      [-1.15, -0.7, -0.32, 0, 0.36, 0.75, 1.2].forEach((spread, i) => {
        const [ax, ay] = edge(aim + spread);
        const sway = Math.sin(now / 260 + i * 1.7) * 5 * (1 - pull);
        const qx = (ax + tx) / 2 + sway, qy = (ay + ty) / 2 + (1 - pull) * 18 + sway; // slack threads sag
        const path = () => { g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(qx, qy, tx, ty); g.stroke(); };
        g.globalAlpha = Math.min(1, pull * 2.2);
        g.strokeStyle = '#050406'; g.lineWidth = 1 + (i % 3) * 1.1 + pull * 1.4; path();
        g.strokeStyle = 'rgba(255,120,130,.6)'; g.lineWidth = 0.7; path();
      });
      g.globalAlpha = 1;
    })(0);
  }

  /* scroll sound */
  // made in the browser: a deep bass rumble (low-passed noise) that swells with faster scrolling
  let audio = null, volume = null, muted = false, flare = 0, fireY = scrollY;
  const speaker = Object.assign(document.createElement('button'), { id: 'sound', type: 'button' });
  const playing = () => !muted && audio && audio.state === 'running';
  const label = () => { speaker.textContent = playing() ? '\u{1F50A} Sound on' : '\u{1F507} Play sound'; speaker.setAttribute('aria-pressed', !!playing()); };
  label();
  const SOUND = false; // set to true to bring back the music, the effects and their button
  if (SOUND && !reduced) document.body.append(speaker);

  function airLoop() {
    const rate = audio.sampleRate, n = rate * 4, fade = rate / 2, raw = new Float32Array(n + fade);
    for (let i = 0, soft = 0; i < raw.length; i++) {
      soft += (Math.random() * 2 - 1 - soft) * 0.04; // keep mostly the low end
      raw[i] = Math.max(-1, Math.min(1, soft * 4));
    }
    const buf = audio.createBuffer(1, n, rate), d = buf.getChannelData(0);
    d.set(raw.subarray(0, n));
    for (let i = 0; i < fade; i++) d[i] = raw[i] * (i / fade) + raw[n + i] * (1 - i / fade); // no seam when it repeats
    return buf;
  }
  // background music: four slow minor-key chords with a few soft bell notes, 24 s loop
  let tune = null;
  function musicLoop() {
    const rate = 22050, len = rate * 24, buf = audio.createBuffer(1, len, rate), d = buf.getChannelData(0);
    // a tail running past the end wraps to the start, so the loop has no seam
    const note = (midi, at, dur, amp, env) => {
      const w = 2 * Math.PI * 440 * 2 ** ((midi - 69) / 12) / rate, from = at * rate, n = dur * rate;
      for (let i = 0; i < n; i++) d[(from + i) % len] += amp * env(i / n, i / rate) * (Math.sin(w * i) + 0.35 * Math.sin(w * 1.004 * i) + 0.12 * Math.sin(w * 2 * i));
    };
    const swell = (t) => Math.sin(Math.PI * t) ** 2, bell = (t, sec) => Math.min(1, sec * 60) * Math.exp(-sec * 2.2) * (1 - t);
    [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]].forEach((chord, c) => { // Am F C G
      chord.forEach((m, k) => note(m, c * 6, 8, k ? 0.07 : 0.1, swell));
      [1, 2, 3, 2].forEach((k, i) => note(chord[k] + 12, c * 6 + i * 1.5, 2.5, 0.045, bell));
    });
    return buf;
  }
  // heard only while the page is scrolling; fades out as soon as it stops
  let moving = false, still = 0, sweep = null;
  function level() {
    if (!volume) return;
    tune.gain.setTargetAtTime(muted || document.hidden ? 0 : 0.3, audio.currentTime, 0.4);
    const on = moving && !muted && !document.hidden, now = audio.currentTime;
    volume.gain.setTargetAtTime(on ? 0.18 + flare * 0.08 : 0, now, on ? 0.06 : 0.14);
    sweep.frequency.setTargetAtTime(on ? 150 + flare * 90 : 120, now, 0.15);
  }
  // browsers only allow sound after the visitor has clicked or pressed a key
  function unlock() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!SOUND || reduced || !Ctx) return;
    if (!audio) {
      audio = new Ctx();
      audio.addEventListener('statechange', () => { label(); level(); });
      volume = audio.createGain();
      volume.gain.value = 0;
      const src = audio.createBufferSource();
      src.buffer = airLoop(); src.loop = true;
      const limit = audio.createDynamicsCompressor(); // louder without distorting
      sweep = audio.createBiquadFilter();
      sweep.type = 'lowpass'; sweep.frequency.value = 120; sweep.Q.value = 4;
      src.connect(sweep).connect(volume).connect(limit).connect(audio.destination);
      src.start();
      tune = audio.createGain(); tune.gain.value = 0;
      const song = audio.createBufferSource();
      song.buffer = musicLoop(); song.loop = true;
      song.connect(tune).connect(audio.destination);
      song.start();
    }
    if (audio.state === 'suspended') audio.resume().then(() => { label(); level(); });
    label(); level();
  }
  addEventListener('pointerdown', unlock);
  addEventListener('pointerup', unlock);
  addEventListener('touchend', unlock);
  addEventListener('keydown', unlock);
  addEventListener('scroll', () => {
    const step = scrollY - fireY;
    fireY = scrollY;
    clearTimeout(still);
    moving = step !== 0;
    flare = moving ? Math.min(1, flare + Math.abs(step) / 700) : 0;
    if (moving) still = setTimeout(() => { moving = false; flare = 0; level(); }, 220);
    level();
  }, { passive: true });
  document.addEventListener('visibilitychange', level);
  let wasPlaying = false; // was it already audible when the button was pressed?
  speaker.addEventListener('pointerdown', (e) => { e.stopPropagation(); wasPlaying = !!playing(); });
  speaker.addEventListener('click', (e) => {
    muted = e.detail ? wasPlaying : !!playing(); // keyboard presses have no pointerdown
    unlock(); label(); level();
  });

  setTimeout(unlock, 0); // build the sound now, so the first click or key press starts it with no wait

  // short sounds for everything else that moves
  //      from Hz, to Hz, seconds, loudness, noise or tone, ms before it can repeat
  const kinds = {
    whoosh: [250, 1400, 0.45, 0.22, 'noise', 180],
    thud: [130, 45, 0.3, 0.3, 'sine', 90],
    tick: [900, 700, 0.05, 0.06, 'triangle', 70],
    blip: [420, 640, 0.14, 0.07, 'sine', 200],
    zap: [3200, 1500, 0.09, 0.07, 'noise', 260],
  };
  const lastPlayed = {};
  let grain = null;
  ping = (kind) => {
    const [from, to, sec, loud, type, gap] = kinds[kind], ms = performance.now();
    if (!playing() || document.hidden || ms - (lastPlayed[kind] || 0) < gap) return;
    lastPlayed[kind] = ms;
    const now = audio.currentTime, g = audio.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(loud, now + Math.min(0.08, sec / 3));
    g.gain.exponentialRampToValueAtTime(0.001, now + sec);
    let src, pitch;
    if (type === 'noise') {
      if (!grain) {
        grain = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
        const d = grain.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      src = audio.createBufferSource(); src.buffer = grain;
      const band = audio.createBiquadFilter(); band.type = 'bandpass'; band.Q.value = 1.4;
      pitch = band.frequency;
      src.connect(band).connect(g);
    } else {
      src = audio.createOscillator(); src.type = type;
      pitch = src.frequency;
      src.connect(g);
    }
    pitch.setValueAtTime(from, now);
    pitch.exponentialRampToValueAtTime(to, now + sec);
    g.connect(audio.destination);
    src.start(now); src.stop(now + sec);
  };
  // watch the page: cards and photos changing state, numbers counting, slides and typing
  new MutationObserver((changes) => changes.forEach((c) => {
    if (c.type === 'attributes') {
      const had = (c.oldValue || '').split(' ');
      if (['gone', 'active', 'lit'].some((k) => had.includes(k) !== c.target.classList.contains(k))) ping('whoosh');
      return;
    }
    const el = c.target.nodeType === 1 ? c.target : c.target.parentElement;
    if (!el) return;
    if (el.closest('[data-to], .term')) ping('tick');
    else if (el.closest('#p-cap, #m-cap, #m-name')) ping('blip');
  })).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  let mouseX = 0, mouseY = 0; // the lightning that follows the mouse
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || Math.hypot(e.clientX - mouseX, e.clientY - mouseY) < 24) return;
    mouseX = e.clientX; mouseY = e.clientY;
    ping('zap');
  });
  addEventListener('click', (e) => { if (e.target.closest('a, button') && e.target.closest('#sound') === null) ping('blip'); });

  // the terminal line in Contact types itself, letter by letter
  const term = $('.term');
  if (term && !reduced) {
    const node = [...term.childNodes].find((n) => n.nodeType === 3 && n.textContent.includes('say hello'));
    const text = node.textContent, head = text.slice(0, text.indexOf('say'));
    node.textContent = head;
    let typing = false;
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || typing) return;
      typing = true;
      let i = head.length;
      (function type() {
        node.textContent = text.slice(0, ++i);
        if (i < text.length) return setTimeout(type, 110 + Math.random() * 90);
        setTimeout(() => { node.textContent = head; typing = false; }, 9000); // ready to type again next visit
      })();
    }, { threshold: 1 }).observe(term);
  }
})();
