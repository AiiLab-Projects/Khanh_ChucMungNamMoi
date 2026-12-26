/* Khu vực lời chúc Tết ngẫu nhiên: lọc theo nhóm, chuyển cảnh mềm, sao chép, chia sẻ, tải thiệp PNG. */
(function (T) {
  'use strict';

  const { $, $$, bag, copyText, share, toast } = T.ui;
  const cats = T.data.wishCategories;
  const pools = {};
  const allWishes = [];

  Object.keys(T.data.wishes).forEach((id) => {
    pools[id] = bag(T.data.wishes[id].map((text) => ({ text, cat: id })));
    T.data.wishes[id].forEach((text) => allWishes.push({ text, cat: id }));
  });
  pools.all = bag(allWishes);

  const chipsEl = $('#wishChips');
  const textEl = $('#wishText');
  const bodyEl = $('#wishBody');
  const tagEl = $('#wishTag');
  const toEl = $('#wishTo');
  const nameEl = $('#wishName');
  const countEl = $('#wishCount');

  let current = null;
  let activeCat = 'all';
  let received = 0;
  let swapTimer = 0;

  function catLabel(id) { return cats.find((c) => c.id === id).to; }

  function renderChips() {
    chipsEl.innerHTML = '';
    cats.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = c.label;
      b.dataset.id = c.id;
      b.setAttribute('aria-pressed', String(c.id === activeCat));
      chipsEl.appendChild(b);
    });
  }

  function words(text) {
    const frag = document.createDocumentFragment();
    let i = 0;
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const s = document.createElement('span');
      s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part;
      frag.appendChild(s);
    });
    return frag;
  }

  function renderRecipient() {
    const n = nameEl.value.trim();
    toEl.hidden = !n;
    toEl.textContent = n ? 'Gửi tặng ' + n + ',' : '';
  }

  function paint() {
    textEl.replaceChildren(words(current.text));
    tagEl.textContent = catLabel(activeCat === 'all' ? current.cat : activeCat);
    bodyEl.classList.remove('is-leaving');
  }

  function next(opts) {
    opts = opts || {};
    current = pools[activeCat]();
    received++;
    countEl.textContent = received > 0 ? 'Bạn đã nhận ' + received + ' lời chúc xuân.' : '';
    clearTimeout(swapTimer);
    if (opts.instant || T.fx.reduce) { paint(); return; }
    bodyEl.classList.add('is-leaving');
    swapTimer = setTimeout(paint, 260);
  }

  function fullText() {
    const n = nameEl.value.trim();
    return (n ? 'Gửi tặng ' + n + ',\n' : '') + current.text;
  }

  /* ---------- Tải thiệp thành ảnh PNG ---------- */
  function wrap(ctx, text, maxW) {
    const out = [];
    text.split('\n').forEach((para) => {
      let line = '';
      para.split(' ').forEach((w) => {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test;
      });
      out.push(line);
    });
    return out;
  }

  async function downloadCard() {
    const btn = $('#wishDownload');
    btn.disabled = true;
    try {
      if (document.fonts && document.fonts.load) {
        await Promise.all([
          document.fonts.load('700 56px "Dancing Script"'),
          document.fonts.load('400 120px "Ma Shan Zheng"', '福'),
          document.fonts.load('800 40px "Playfair Display"')
        ]).catch(() => {});
      }
      const W = 1080, H = 1350;
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d');

      const bg = g.createRadialGradient(W / 2, 0, 100, W / 2, H * 0.4, H);
      bg.addColorStop(0, '#d4172a'); bg.addColorStop(0.6, '#8f0f1c'); bg.addColorStop(1, '#4a0710');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);

      g.strokeStyle = '#f6c33b'; g.lineWidth = 6; g.strokeRect(36, 36, W - 72, H - 72);
      g.lineWidth = 2; g.strokeRect(58, 58, W - 116, H - 116);

      g.save(); g.globalAlpha = 0.09; g.fillStyle = '#ffe08a';
      g.font = '760px "Ma Shan Zheng", KaiTi, STKaiti, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('福', W / 2, H / 2 + 20); g.restore();

      const S = T.fx.sprites;
      [[40, 40, S.mai, 0], [W - 40, 40, S.dao, 1.2], [40, H - 40, S.dao, 2.4], [W - 40, H - 40, S.mai, 3.6]].forEach(([x, y, img, r]) => {
        g.save(); g.translate(x, y); g.rotate(r); g.drawImage(img, -90, -90, 180, 180); g.restore();
      });

      g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.fillStyle = '#ffe08a'; g.font = '800 50px "Playfair Display", Georgia, serif';
      g.fillText('CHÚC MỪNG NĂM MỚI', W / 2, 230);
      g.font = '700 54px "Dancing Script", "Segoe Script", cursive';
      g.fillStyle = '#fff3d6';
      g.fillText('Xuân an khang – Tết thịnh vượng', W / 2, 305);

      const n = nameEl.value.trim();
      let y0 = 430;
      if (n) { g.fillStyle = '#f6c33b'; g.font = '700 58px "Dancing Script", cursive'; g.fillText('Gửi tặng ' + n + ',', W / 2, y0); y0 += 40; }

      let size = 64, lines;
      const maxW = W - 300, maxH = H - y0 - 300;
      do {
        g.font = '700 ' + size + 'px "Dancing Script", "Segoe Script", cursive';
        lines = wrap(g, current.text, maxW);
        size -= 2;
      } while (lines.length * (size + 2) * 1.35 > maxH && size > 30);
      size += 2;
      const lh = size * 1.35;
      const total = lines.length * lh;
      let y = y0 + Math.max(60, (maxH - total) / 2) + size * 0.6;
      g.fillStyle = '#ffe9a8';
      lines.forEach((ln) => { g.fillText(ln, W / 2, y); y += lh; });

      g.fillStyle = '#f6c33b'; g.font = '600 34px "Be Vietnam Pro", sans-serif';
      const cc = T.state.canChi.name;
      g.fillText('— Xuân ' + cc + ' —', W / 2, H - 120);

      await new Promise((res) => c.toBlob((blob) => {
        if (!blob) { toast('Không thể tạo ảnh thiệp.'); res(); return; }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'thiep-chuc-tet.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        toast('Đã tải thiệp Tết về máy.');
        res();
      }, 'image/png'));
    } catch (e) {
      toast('Không thể tạo ảnh thiệp.');
    } finally {
      btn.disabled = false;
    }
  }

  /* ---------- Kho lời chúc: lưới thẻ theo nhóm ---------- */
  const gridEl = $('#wishGrid'), moreBtn = $('#wishMore'), noteEl = $('#galleryNote'), titleEl = $('#galleryTitle');
  const STEP = 6;
  let gridList = [], shown = 0;
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function cardHTML(item, i) {
    const label = cats.find((c) => c.id === item.cat).label;
    return '<article class="wcard" style="--i:' + (i % STEP) + '" data-i="' + i + '">' +
      '<span class="wcard__tag">' + label + '</span>' +
      '<p class="wcard__text">' + esc(item.text) + '</p>' +
      '<div class="wcard__actions">' +
      '<button type="button" class="wbtn" data-act="use">Lên thiệp</button>' +
      '<button type="button" class="wbtn" data-act="copy">Sao chép</button>' +
      '<div class="share"><button type="button" class="wbtn" data-act="share" aria-haspopup="true" aria-expanded="false">Chia sẻ</button><div class="share__menu" role="menu" hidden></div></div>' +
      '</div></article>';
  }

  function showMore() {
    const slice = gridList.slice(shown, shown + STEP);
    gridEl.insertAdjacentHTML('beforeend', slice.map((it, k) => cardHTML(it, shown + k)).join(''));
    shown += slice.length;
    moreBtn.hidden = shown >= gridList.length;
    noteEl.textContent = 'Đang hiển thị ' + shown + ' / ' + gridList.length + ' lời chúc';
  }

  function buildGrid() {
    const src = activeCat === 'all' ? allWishes : T.data.wishes[activeCat].map((text) => ({ text, cat: activeCat }));
    gridList = shuffled(src);
    shown = 0;
    gridEl.innerHTML = '';
    titleEl.textContent = 'Kho lời chúc – ' + cats.find((c) => c.id === activeCat).label;
    showMore();
  }

  function useOnCard(item) {
    current = item;
    bodyEl.classList.add('is-leaving');
    clearTimeout(swapTimer);
    swapTimer = setTimeout(paint, T.fx.reduce ? 0 : 260);
    $('#wishCard').scrollIntoView({ behavior: T.fx.reduce ? 'auto' : 'smooth', block: 'center' });
  }

  function init() {
    renderChips();
    chipsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      activeCat = b.dataset.id;
      $$('.chip', chipsEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      next();
      buildGrid();
    });

    moreBtn.addEventListener('click', showMore);
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const card = btn.closest('.wcard');
      const item = gridList[+card.dataset.i];
      if (btn.dataset.act === 'use') useOnCard(item);
      else if (btn.dataset.act === 'copy') copyText(item.text + '\n— Xuân Đoàn Viên');
      else share(btn, card.querySelector('.share__menu'), item.text);
    });
    buildGrid();

    $('#wishNext').addEventListener('click', () => {
      next();
      const r = $('#wishCard').getBoundingClientRect();
      T.fx.explode(r.left + r.width / 2, r.top + 30, { count: 40, soft: true });
    });
    $('#wishCopy').addEventListener('click', () => copyText(fullText() + '\n— Xuân Đoàn Viên'));
    $('#wishShare').addEventListener('click', (e) => share(e.currentTarget, $('#shareMenu'), fullText()));
    $('#wishDownload').addEventListener('click', downloadCard);
    nameEl.addEventListener('input', renderRecipient);
    nameEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#wishNext').click(); });

    next({ instant: true });
    received = 0;
    countEl.textContent = '';
    renderRecipient();
  }

  T.wishes = { init, next, pools, categories: cats, randomShort: () => pools.ngangon().text };
})(window.Tet);
