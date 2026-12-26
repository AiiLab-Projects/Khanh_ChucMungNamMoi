/* Họa tiết sinh bằng mã: cành mai/đào ở góc hero, các ngôi sao lấp lánh. */
(function (T) {
  'use strict';

  /** Bộ sinh số ngẫu nhiên có hạt giống, để cành hoa luôn giống nhau mỗi lần tải trang. */
  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  function bezier(p, t) {
    const u = 1 - t;
    return {
      x: u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6],
      y: u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7]
    };
  }

  /**
   * Vẽ một cành cây có hoa.
   * branches: [{ d: [x0,y0,c1x,c1y,c2x,c2y,x1,y1], w: độ dày, n: số hoa }]
   * Trả về chuỗi SVG (không gồm thẻ <svg>).
   */
  function branchesSVG(branches, flowerId, seed, opts) {
    opts = opts || {};
    const r = rng(seed);
    let wood = '', leaves = '', flowers = '', buds = '';
    branches.forEach((b) => {
      const d = b.d;
      wood += '<path d="M' + d[0] + ' ' + d[1] + 'C' + d[2] + ' ' + d[3] + ' ' + d[4] + ' ' + d[5] + ' ' + d[6] + ' ' + d[7] + '" stroke-width="' + b.w + '"/>';
      for (let i = 0; i < b.n; i++) {
        const t = 0.18 + (i / Math.max(1, b.n - 1)) * 0.82;
        const pt = bezier(d, Math.min(1, t));
        const size = (opts.size || 26) * (0.7 + r() * 0.7);
        const x = pt.x + (r() - 0.5) * 26, y = pt.y + (r() - 0.5) * 26;
        if (r() < 0.2) buds += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (size * 0.14).toFixed(1) + '"/>';
        else flowers += '<use class="fl" href="#' + flowerId + '" x="' + (x - size / 2).toFixed(1) + '" y="' + (y - size / 2).toFixed(1) + '" width="' + size.toFixed(1) + '" height="' + size.toFixed(1) + '"/>';
        if (opts.leaves && r() < 0.35) {
          const lx = pt.x + (r() - 0.5) * 34, ly = pt.y + (r() - 0.5) * 34, rot = (r() * 360) | 0;
          leaves += '<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="9" ry="3.6" transform="rotate(' + rot + ' ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ')"/>';
        }
      }
    });
    return { wood: wood, leaves: leaves, flowers: flowers, buds: buds };
  }

  function heroBranch(flowerId, seed) {
    const branches = [
      { d: [-30, 30, 120, 40, 210, 90, 340, 190], w: 9, n: 8 },
      { d: [110, 52, 150, 20, 210, 20, 270, 56], w: 5, n: 5 },
      { d: [200, 92, 230, 70, 290, 80, 360, 120], w: 4.5, n: 5 },
      { d: [250, 138, 260, 190, 290, 230, 300, 250], w: 4, n: 4 },
      { d: [60, 40, 70, 90, 100, 130, 130, 170], w: 4, n: 4 }
    ];
    const g = branchesSVG(branches, flowerId, seed, { size: 30 });
    return '<svg viewBox="0 0 400 280" aria-hidden="true"><g fill="none" stroke="#5a2d12" stroke-linecap="round">' + g.wood + '</g>' +
      '<g fill="#d9480f">' + g.buds + '</g>' + g.flowers + '</svg>';
  }

  function initBranches() {
    document.querySelectorAll('[data-branch]').forEach((el, i) => {
      el.innerHTML = heroBranch(el.dataset.branch, 7 + i * 31);
    });
  }

  function initSparkles() {
    const host = document.getElementById('sparkles');
    if (!host) return;
    const r = rng(2027);
    const n = innerWidth < 700 ? 18 : 34;
    let html = '';
    for (let i = 0; i < n; i++) {
      html += '<i style="left:' + (r() * 100).toFixed(1) + '%;top:' + (r() * 100).toFixed(1) + '%;--s:' + (6 + r() * 12).toFixed(0) + 'px;--d:' + (r() * 4).toFixed(2) + 's;--t:' + (2.2 + r() * 2.5).toFixed(1) + 's"></i>';
    }
    host.innerHTML = html;
  }

  T.decor = { rng, bezier, branchesSVG, initBranches, initSparkles };
})(window.Tet);
