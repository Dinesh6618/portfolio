/* Placeholder artwork drawn on canvas, so the site needs no image files. */
window.ART = (() => {
  const load = (src) => new Promise((res) => {
    if (!src) return res(null);
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });

  function smoke(g, x, y, r, n) {
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, d = r * ((i * 37) % 100) / 100;
      const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 1.1, s = r * (0.25 + ((i * 53) % 60) / 100);
      const gr = g.createRadialGradient(px, py, 0, px, py, s);
      gr.addColorStop(0, `rgba(${i % 3 ? '216,30,47' : '255,42,59'},.13)`);
      gr.addColorStop(1, 'rgba(163,21,21,0)');
      g.fillStyle = gr;
      g.fillRect(px - s, py - s, s * 2, s * 2);
    }
  }

  // Head-and-shoulders silhouette with red rim light. (cx, base) = bottom centre, h = height.
  function figure(g, cx, base, h) {
    const u = h / 100;
    const body = new Path2D();
    body.moveTo(cx - 40 * u, base);
    body.bezierCurveTo(cx - 38 * u, base - 30 * u, cx - 24 * u, base - 37 * u, cx - 9 * u, base - 41 * u);
    body.lineTo(cx - 9 * u, base - 52 * u);
    body.bezierCurveTo(cx - 24 * u, base - 62 * u, cx - 22 * u, base - 96 * u, cx + 1 * u, base - 95 * u);
    body.bezierCurveTo(cx + 24 * u, base - 94 * u, cx + 22 * u, base - 62 * u, cx + 9 * u, base - 52 * u);
    body.lineTo(cx + 9 * u, base - 41 * u);
    body.bezierCurveTo(cx + 24 * u, base - 37 * u, cx + 38 * u, base - 30 * u, cx + 40 * u, base);
    body.closePath();
    const fill = g.createLinearGradient(cx - 40 * u, 0, cx + 40 * u, 0);
    fill.addColorStop(0, '#09080b'); fill.addColorStop(0.62, '#141016'); fill.addColorStop(1, '#4a0d14');
    g.fillStyle = fill; g.fill(body);
    g.save(); g.clip(body);
    g.strokeStyle = '#ff2a3b'; g.lineWidth = 2.2 * u; g.shadowColor = '#ff2a3b'; g.shadowBlur = 5 * u;
    g.translate(-1.1 * u, 0); g.stroke(body);
    g.restore();
  }

  async function hero(cfg, narrow) {
    const [bg, me] = await Promise.all([load(cfg.images.hero), load(cfg.images.portrait)]);
    const c = document.createElement('canvas'); c.width = 1920; c.height = 1080;
    const g = c.getContext('2d');
    g.fillStyle = '#0a0507'; g.fillRect(0, 0, 1920, 1080);
    if (bg) { g.drawImage(bg, 0, 0, 1920, 1080); return c; }
    const x = narrow ? 960 : 1260, y = 430;
    const burst = g.createRadialGradient(x, y, 40, x, y, 820);
    burst.addColorStop(0, '#ff3a30'); burst.addColorStop(0.28, '#e3101c'); burst.addColorStop(0.58, '#6d050d'); burst.addColorStop(1, 'rgba(10,5,7,0)');
    g.fillStyle = burst; g.fillRect(0, 0, 1920, 1080);
    // light streaks running out from behind the portrait
    g.save(); g.globalCompositeOperation = 'lighter'; g.shadowColor = '#ff2a3b'; g.shadowBlur = 24;
    [36, 52, 128, 143, 217, 232, 308, 322].forEach((deg, i) => {
      const a = (deg * Math.PI) / 180, from = 250 + (i % 3) * 70;
      g.strokeStyle = `rgba(255,${60 + (i % 2) * 60},60,${i % 2 ? 0.75 : 0.45})`; g.lineWidth = i % 2 ? 4 : 10;
      g.beginPath(); g.moveTo(x + Math.cos(a) * from, y + Math.sin(a) * from); g.lineTo(x + Math.cos(a) * 1400, y + Math.sin(a) * 1400); g.stroke();
    });
    g.restore();
    smoke(g, x - 330, 800, 340, 45);
    smoke(g, x + 370, 700, 360, 45);
    for (let i = 0; i < 130; i++) { // embers
      g.fillStyle = `rgba(255,${90 + (i * 29) % 120},70,${0.25 + (i % 5) * 0.14})`;
      g.beginPath(); g.arc(x - 620 + ((i * 397) % 1240), (i * 211) % 1080, 1 + (i % 4), 0, 7); g.fill();
    }
    // keep the text side dark
    const dark = g.createLinearGradient(0, 0, 1100, 0);
    dark.addColorStop(0, 'rgba(8,5,7,.92)'); dark.addColorStop(0.55, 'rgba(8,5,7,.6)'); dark.addColorStop(1, 'rgba(8,5,7,0)');
    g.fillStyle = dark; g.fillRect(0, 0, 1100, 1080);
    if (!me) figure(g, x, 1080, 900);
    return c;
  }

  // the cut-out person with a red rim glow and a soft bottom edge
  async function person(cfg) {
    const me = await load(cfg.images.portrait);
    if (!me) return null;
    const c = document.createElement('canvas'), pad = 60;
    c.width = me.width + pad * 2; c.height = me.height + pad;
    const g = c.getContext('2d');
    g.shadowColor = '#ff2a3b'; g.shadowBlur = 40;
    g.drawImage(me, pad, pad);
    g.shadowBlur = 0;
    g.globalCompositeOperation = 'destination-out';
    const fade = g.createLinearGradient(0, c.height * 0.82, 0, c.height);
    fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, '#000');
    g.fillStyle = fade; g.fillRect(0, c.height * 0.82, c.width, c.height * 0.18);
    return c;
  }

  async function portrait(cfg, canvas) {
    const me = await load(cfg.images.portrait);
    const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    g.fillStyle = '#12090d'; g.fillRect(0, 0, W, H);
    smoke(g, W / 2, H * 0.42, W * 0.55, 60);
    if (me) { const s = Math.max(W / me.width, H / me.height); g.drawImage(me, (W - me.width * s) / 2, H - me.height * s, me.width * s, me.height * s); }
    else figure(g, W / 2, H, H * 0.82);
  }

  function preview(title, i, tags = []) {
    const c = document.createElement('canvas'); c.width = 960; c.height = 540;
    const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 960, 540);
    bg.addColorStop(0, '#141016'); bg.addColorStop(1, '#1d0a10');
    g.fillStyle = bg; g.fillRect(0, 0, 960, 540);
    const glow = g.createRadialGradient(820, 440, 20, 820, 440, 480);
    glow.addColorStop(0, 'rgba(190,20,40,.45)'); glow.addColorStop(1, 'rgba(190,20,40,0)');
    g.fillStyle = glow; g.fillRect(0, 0, 960, 540);
    // line art, top right: waves, a wire cube or bars
    g.lineWidth = 2;
    const col = (k) => (k % 3 ? 'rgba(255,255,255,.2)' : 'rgba(255,42,59,.75)');
    if (i % 3 === 0) {
      for (let k = 0; k < 16; k++) {
        g.strokeStyle = col(k); g.beginPath();
        for (let x = 0; x <= 300; x += 10) g.lineTo(590 + x, 80 + k * 14 + Math.sin(x / 42 + k * 0.45 + i) * 26);
        g.stroke();
      }
    } else if (i % 3 === 1) {
      const pts = (r, a) => Array.from({ length: 6 }, (_, k) => [750 + Math.cos(a + k * 1.047) * r, 185 + Math.sin(a + k * 1.047) * r]);
      const o = pts(135, i), n = pts(65, i + 0.3);
      [o, n].forEach((p, j) => { g.strokeStyle = col(j); g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.stroke(); });
      o.forEach(([x, y], k) => { g.strokeStyle = col(k); g.beginPath(); g.moveTo(x, y); g.lineTo(...n[k]); g.lineTo(750, 185); g.stroke(); });
    } else {
      for (let k = 0; k < 26; k++) { g.fillStyle = col(k); g.fillRect(590 + k * 12, 280 - (30 + ((k * 47 + i * 31) % 180)), 5, 30 + ((k * 47 + i * 31) % 180)); }
    }
    // no number or title here: the card label and the pop-up heading already show them
    g.font = "500 28px 'General Sans', sans-serif";
    let x = 56;
    tags.forEach((t) => {
      const w = g.measureText(t).width + 40;
      g.strokeStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.roundRect(x, 446, w, 52, 26); g.stroke();
      g.fillStyle = '#d1d5db'; g.fillText(t, x + 20, 482); x += w + 14;
    });
    return c.toDataURL('image/jpeg', 0.88);
  }

  return { hero, person, portrait, preview };
})();
