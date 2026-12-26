/* Khu vực câu đối Tết: hai dải đỏ hai bên, chữ lớn ở giữa, hoành phi phía trên. */
(function (T) {
  'use strict';

  const { $, copyText } = T.ui;
  const list = T.data.couplets;
  const leftEl = $('#cpL'), rightEl = $('#cpR');
  const hoanhEl = $('#cpHoanh'), glyphEl = $('#cpCharGlyph'), labelEl = $('#cpCharLabel');
  const meaningEl = $('#cpMeaning'), dotsEl = $('#cpDots');
  const stageEl = $('#doors');
  let idx = 0;

  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  /** Mỗi âm tiết một dòng, xếp dọc như câu đối treo cột. */
  function strip(text, startDelay) {
    return text.split(/\s+/).map((w, i) => '<span style="--i:' + (i + startDelay) + '">' + esc(w) + '</span>').join('');
  }

  function render(first) {
    const c = list[idx];
    stageEl.classList.remove('is-writing');
    // Vế thứ nhất được viết xong rồi mới đến vế thứ hai
    leftEl.innerHTML = strip(c.left, 0);
    rightEl.innerHTML = strip(c.right, c.left.split(/\s+/).length + 3);
    leftEl.setAttribute('aria-label', 'Vế thứ nhất: ' + c.left);
    rightEl.setAttribute('aria-label', 'Vế thứ hai: ' + c.right);
    hoanhEl.textContent = c.hoanh;
    glyphEl.textContent = c.glyph;
    labelEl.textContent = c.glyphName;
    meaningEl.textContent = c.meaning;
    Array.from(dotsEl.children).forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    void stageEl.offsetWidth;
    stageEl.classList.add('is-writing');
    if (!first) T.audio.sfx.coin();
  }

  function go(n) { idx = (n + list.length) % list.length; render(); }

  function init() {
    dotsEl.innerHTML = list.map((c, i) => '<button type="button" class="dot" data-i="' + i + '" aria-label="Câu đối ' + (i + 1) + ': ' + esc(c.hoanh) + '"></button>').join('');
    dotsEl.addEventListener('click', (e) => { const d = e.target.closest('.dot'); if (d) go(+d.dataset.i); });
    $('#cpPrev').addEventListener('click', () => go(idx - 1));
    $('#cpNext').addEventListener('click', () => go(idx + 1));
    $('#cpChar').addEventListener('click', () => go(idx + 1));
    $('#cpCopy').addEventListener('click', () => {
      const c = list[idx];
      copyText(c.hoanh.toUpperCase() + '\n' + c.left + '\n' + c.right, 'Đã sao chép câu đối!');
    });
    stageEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(idx - 1);
      else if (e.key === 'ArrowRight') go(idx + 1);
    });
    render(true);
    T.router.on('cau-doi', () => render(true));
  }

  T.couplets = { init };
})(window.Tet);
