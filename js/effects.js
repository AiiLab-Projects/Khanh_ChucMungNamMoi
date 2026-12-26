/* Hiệu ứng canvas: hoa mai/đào rơi, pháo hoa, bung lộc (đồng xu + cánh hoa).
   Một vòng requestAnimationFrame duy nhất; tạm dừng khi tab bị ẩn và tôn trọng "giảm chuyển động". */
(function (T) {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const petalCv = document.getElementById('petals');
  const fxCv = document.getElementById('fx');
  const pctx = petalCv.getContext('2d');
  const fctx = fxCv.getContext('2d');
  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  let W = 0, H = 0, dpr = 1;

  /* ---------- Sprites vẽ sẵn (offscreen) để drawImage nhanh ---------- */
  function sprite(size, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    return c;
  }

  function flower(size, inner, outer, edge, notch, centerCol) {
    return sprite(size, (g, s) => {
      g.translate(s / 2, s / 2);
      for (let i = 0; i < 5; i++) {
        g.save();
        g.rotate(i * TAU / 5);
        const grad = g.createRadialGradient(0, -s * 0.2, s * 0.02, 0, -s * 0.24, s * 0.26);
        grad.addColorStop(0, inner); grad.addColorStop(1, outer);
        g.fillStyle = grad; g.strokeStyle = edge; g.lineWidth = s * 0.02;
        g.beginPath();
        if (notch) {
          g.moveTo(0, 0);
          g.bezierCurveTo(-s * 0.24, -s * 0.08, -s * 0.3, -s * 0.34, -s * 0.1, -s * 0.46);
          g.lineTo(0, -s * 0.39);
          g.lineTo(s * 0.1, -s * 0.46);
          g.bezierCurveTo(s * 0.3, -s * 0.34, s * 0.24, -s * 0.08, 0, 0);
        } else {
          g.arc(0, -s * 0.26, s * 0.21, 0, TAU);
        }
        g.fill(); g.stroke();
        g.restore();
      }
      g.fillStyle = centerCol; g.beginPath(); g.arc(0, 0, s * 0.08, 0, TAU); g.fill();
      g.fillStyle = '#ffe066';
      for (let i = 0; i < 8; i++) {
        g.beginPath();
        g.arc(Math.cos(i * TAU / 8) * s * 0.13, Math.sin(i * TAU / 8) * s * 0.13, s * 0.022, 0, TAU);
        g.fill();
      }
    });
  }

  function petal(size, inner, outer) {
    return sprite(size, (g, s) => {
      const grad = g.createLinearGradient(0, 0, s, s);
      grad.addColorStop(0, inner); grad.addColorStop(1, outer);
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(s * 0.5, s * 0.08);
      g.bezierCurveTo(s * 0.98, s * 0.3, s * 0.82, s * 0.86, s * 0.5, s * 0.94);
      g.bezierCurveTo(s * 0.18, s * 0.86, s * 0.02, s * 0.3, s * 0.5, s * 0.08);
      g.fill();
    });
  }

  function coin(size) {
    return sprite(size, (g, s) => {
      const grad = g.createLinearGradient(0, 0, s, s);
      grad.addColorStop(0, '#fff1a8'); grad.addColorStop(0.5, '#f6c33b'); grad.addColorStop(1, '#b9780a');
      g.fillStyle = grad; g.strokeStyle = '#a86a00'; g.lineWidth = s * 0.05;
      g.beginPath(); g.arc(s / 2, s / 2, s * 0.46, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = '#7a0c17'; g.fillRect(s * 0.37, s * 0.37, s * 0.26, s * 0.26);
      g.strokeStyle = '#a86a00'; g.strokeRect(s * 0.37, s * 0.37, s * 0.26, s * 0.26);
    });
  }

  const S = {
    mai: flower(56, '#fff3a6', '#f2a900', '#e0a000', false, '#d9480f'),
    dao: flower(56, '#ffe6ee', '#f0577f', '#e0527a', true, '#e0527a'),
    maiPetal: petal(40, '#fff3a6', '#f2a900'),
    daoPetal: petal(40, '#ffe6ee', '#f0577f'),
    coin: coin(40)
  };

  /* ---------- Kích thước canvas ---------- */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = window.innerWidth; H = window.innerHeight;
    [petalCv, fxCv].forEach((c) => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    initPetals();
  }

  /* ---------- Cánh hoa rơi ---------- */
  let petals = [];
  const petalImgs = [S.mai, S.dao, S.maiPetal, S.daoPetal, S.maiPetal, S.daoPetal];

  function newPetal(initial) {
    const size = rand(11, 24);
    return {
      x: rand(0, W), y: initial ? rand(-20, H) : rand(-60, -10), s: size,
      vy: rand(24, 52) * (size / 18), amp: rand(14, 42), fr: rand(0.5, 1.2), ph: rand(0, TAU),
      r: rand(0, TAU), vr: rand(-1.1, 1.1), fl: rand(0.8, 1.8), fp: rand(0, TAU),
      img: pick(petalImgs), a: rand(0.55, 0.95), t: 0, drift: rand(-8, 10)
    };
  }

  function initPetals() {
    const n = reduce ? 0 : (W < 700 ? 14 : W < 1200 ? 22 : W < 1800 ? 30 : 40);
    petals = [];
    for (let i = 0; i < n; i++) petals.push(newPetal(true));
  }

  function stepPetals(dt) {
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pctx.clearRect(0, 0, W, H);
    for (const p of petals) {
      p.t += dt;
      p.y += p.vy * dt;
      p.baseX = (p.baseX === undefined ? p.x : p.baseX) + p.drift * dt;
      p.x = p.baseX + Math.sin(p.t * p.fr + p.ph) * p.amp;
      p.r += p.vr * dt;
      if (p.y > H + 40) { Object.assign(p, newPetal(false), { baseX: undefined }); }
      const flip = Math.abs(Math.cos(p.t * p.fl + p.fp)) * 0.75 + 0.25;
      pctx.globalAlpha = p.a;
      pctx.save();
      pctx.translate(p.x, p.y);
      pctx.rotate(p.r);
      pctx.scale(1, flip);
      pctx.drawImage(p.img, -p.s / 2, -p.s / 2, p.s, p.s);
      pctx.restore();
    }
    pctx.globalAlpha = 1;
  }

  /* ---------- Hạt (pháo hoa, đồng xu, cánh hoa bung ra) ---------- */
  const parts = [];
  const rockets = [];
  const HUES = [[48, 100, 62], [8, 95, 60], [340, 90, 68], [32, 100, 58], [120, 70, 60], [52, 100, 78]];
  let ambientOn = false, ambientTimer = 0, ambientRate = 2.8, finaleUntil = 0, finaleTimer = 0;

  function explode(x, y, opts) {
    opts = opts || {};
    const n = opts.count || (W < 700 ? 46 : 72);
    const base = opts.hue || pick(HUES);
    const second = pick(HUES);
    const ring = Math.random() < 0.35;
    for (let i = 0; i < n; i++) {
      const a = ring ? (i / n) * TAU : rand(0, TAU);
      const sp = ring ? rand(150, 180) : rand(40, 210);
      const col = Math.random() < 0.3 ? second : base;
      parts.push({
        k: 's', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0, max: rand(0.9, 1.7) * (opts.soft ? 0.85 : 1), g: 90, drag: 1.6,
        w: rand(1.4, 2.6), h: col[0], s: col[1], l: col[2]
      });
    }
    for (let i = 0; i < 8; i++) {
      parts.push({ k: 's', x, y, vx: rand(-30, 30), vy: rand(-30, 30), life: 0, max: rand(0.12, 0.25), g: 0, drag: 2, w: rand(8, 15), h: 50, s: 100, l: 85, flash: true });
    }
    T.audio && T.audio.sfx.pop(opts.soft ? 0.12 : 0.2);
    wake();
  }

  function launch(x, targetY) {
    rockets.push({ x, y: H + 10, vy: -rand(520, 700), ty: targetY, dx: rand(-20, 20) });
    wake();
  }

  function lixiBurst(x, y) {
    const coins = reduce ? 8 : 16, pets = reduce ? 8 : 22;
    for (let i = 0; i < coins; i++) {
      const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), sp = rand(180, 520);
      parts.push({ k: 'c', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: rand(1.7, 2.6), g: 780, drag: 0.5, size: rand(14, 24), sp: rand(5, 11), ph: rand(0, TAU), a: 1 });
    }
    for (let i = 0; i < pets; i++) {
      const a = rand(0, TAU), sp = rand(80, 360);
      parts.push({ k: 'p', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, life: 0, max: rand(2, 3.4), g: 150, drag: 1.1, size: rand(12, 24), img: pick(petalImgs), r: rand(0, TAU), vr: rand(-4, 4), sp: rand(2, 5), ph: rand(0, TAU) });
    }
    for (let i = 0; i < 46; i++) {
      const a = rand(0, TAU), sp = rand(60, 330);
      parts.push({ k: 's', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: rand(0.5, 1.1), g: 220, drag: 1.8, w: rand(1.4, 3), h: 46, s: 100, l: rand(60, 85) });
    }
    wake();
  }

  function stepFx(dt) {
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fctx.clearRect(0, 0, W, H);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy * dt; r.x += r.dx * dt; r.vy *= 1 - 0.55 * dt;
      fctx.globalCompositeOperation = 'lighter';
      fctx.strokeStyle = 'rgba(255,220,140,.9)'; fctx.lineWidth = 2.2; fctx.lineCap = 'round';
      fctx.beginPath(); fctx.moveTo(r.x - r.dx * 0.05, r.y - r.vy * 0.045); fctx.lineTo(r.x, r.y); fctx.stroke();
      if (r.y <= r.ty || r.vy > -140) { explode(r.x, r.y); rockets.splice(i, 1); }
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life += dt;
      if (p.life >= p.max) { parts.splice(i, 1); continue; }
      const k = 1 - p.life / p.max;
      const damp = Math.exp(-p.drag * dt);
      p.vx *= damp; p.vy = p.vy * damp + p.g * dt;
      const px = p.x, py = p.y;
      p.x += p.vx * dt; p.y += p.vy * dt;

      if (p.k === 's') {
        fctx.globalCompositeOperation = 'lighter';
        fctx.strokeStyle = 'hsla(' + p.h + ',' + p.s + '%,' + p.l + '%,' + Math.min(1, k * 1.4) + ')';
        fctx.lineWidth = p.w * (p.flash ? 1 : 0.6 + k * 0.6);
        fctx.lineCap = 'round';
        fctx.beginPath(); fctx.moveTo(px - p.vx * 0.02, py - p.vy * 0.02); fctx.lineTo(p.x, p.y); fctx.stroke();
      } else if (p.k === 'c') {
        fctx.globalCompositeOperation = 'source-over';
        fctx.globalAlpha = Math.min(1, k * 2);
        const sx = Math.abs(Math.cos(p.life * p.sp + p.ph)) * 0.85 + 0.15;
        fctx.save(); fctx.translate(p.x, p.y); fctx.scale(sx, 1);
        fctx.drawImage(S.coin, -p.size / 2, -p.size / 2, p.size, p.size);
        fctx.restore(); fctx.globalAlpha = 1;
      } else {
        fctx.globalCompositeOperation = 'source-over';
        fctx.globalAlpha = Math.min(1, k * 2);
        p.r += p.vr * dt;
        fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.r);
        fctx.scale(1, Math.abs(Math.cos(p.life * p.sp + p.ph)) * 0.7 + 0.3);
        fctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
        fctx.restore(); fctx.globalAlpha = 1;
      }
    }
    fctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- Pháo hoa nền & màn kết ---------- */
  function ambientTick() {
    if (!ambientOn || document.hidden) return;
    launch(rand(W * 0.12, W * 0.88), rand(H * 0.12, H * 0.45));
  }

  function setAmbient(v, rate) {
    if (reduce && v) return;
    ambientRate = rate || 2.8;
    if (v === ambientOn) return;
    ambientOn = v;
    clearInterval(ambientTimer);
    if (v) ambientTimer = setInterval(ambientTick, ambientRate * 1000);
  }

  function finale(ms) {
    finaleUntil = performance.now() + (ms || 8000);
    clearInterval(finaleTimer);
    const shoot = () => {
      if (performance.now() > finaleUntil) { clearInterval(finaleTimer); return; }
      const n = 1 + ((Math.random() * 2) | 0);
      for (let i = 0; i < n; i++) setTimeout(() => launch(rand(W * 0.08, W * 0.92), rand(H * 0.1, H * 0.5)), i * 160);
    };
    shoot();
    finaleTimer = setInterval(shoot, 520);
  }

  /* ---------- Vòng lặp chung ---------- */
  let raf = 0, last = 0, fxDirty = false;

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    if (petals.length) stepPetals(dt);
    if (parts.length || rockets.length) { stepFx(dt); fxDirty = true; }
    else if (fxDirty) { fctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.clearRect(0, 0, W, H); fxDirty = false; }
    if (!petals.length && !parts.length && !rockets.length && !fxDirty) { cancelAnimationFrame(raf); raf = 0; }
  }

  // Hiệu ứng chỉ chạy sau khi người dùng rời màn hình intro (T.fx.enable)
  let enabled = false;
  function wake() { if (enabled && !raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake();
  });

  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); wake(); }, 150); });

  resize();

  T.fx = {
    reduce,
    enable() { enabled = true; resize(); wake(); },
    sprites: S,
    explode: (x, y, o) => explode(x, y, o),
    launch,
    lixiBurst,
    setAmbient,
    finale,
    /** Bắn một quả pháo hoa nhẹ ở vị trí con trỏ. */
    sparkAt(x, y) { explode(x, y, { count: W < 700 ? 34 : 50, soft: true }); }
  };
})(window.Tet);
