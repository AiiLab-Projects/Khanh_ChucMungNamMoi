/* Khu vực thơ chúc Tết: các tab chủ đề, thơ viết trên giấy đỏ / giấy vàng kiểu thư pháp. */
(function (T) {
  'use strict';

  const { $, $$, copyText } = T.ui;
  const tabsEl = $('#poemTabs');
  const papersEl = $('#poemPapers');
  let active = T.data.poemTabs[0].id;

  function renderTabs() {
    tabsEl.innerHTML = '';
    T.data.poemTabs.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tab'; b.role = 'tab';
      b.id = 'tab-' + t.id; b.textContent = t.label; b.dataset.id = t.id;
      b.setAttribute('aria-selected', String(t.id === active));
      b.tabIndex = t.id === active ? 0 : -1;
      tabsEl.appendChild(b);
    });
    papersEl.setAttribute('aria-labelledby', 'tab-' + active);
  }

  function paperHTML(p, i) {
    const tone = i % 2 === 0 ? 'red' : 'gold';
    const tilt = [-1.4, 0.9, -0.6][i % 3];
    return '<article class="paper paper--' + tone + '" style="--tilt:' + tilt + 'deg;--i:' + i + '">' +
      '<span class="paper__rod paper__rod--t"></span>' +
      '<h3 class="paper__title">' + p.title + '</h3>' +
      '<span class="paper__orn" aria-hidden="true"><svg><use href="#i-coin"/></svg></span>' +
      '<p class="paper__poem">' + p.lines.map((l, n) => '<span style="--n:' + n + '">' + l + '</span>').join('') + '</p>' +
      '<div class="paper__foot"><button class="paper__copy" type="button" data-i="' + i + '">Sao chép</button>' +
      '<span class="paper__seal" aria-hidden="true">' + p.seal + '</span></div>' +
      '<span class="paper__rod paper__rod--b"></span>' +
      '</article>';
  }

  function renderPapers() {
    const list = T.data.poems[active];
    papersEl.classList.remove('is-in');
    papersEl.innerHTML = list.map(paperHTML).join('');
    void papersEl.offsetWidth;
    papersEl.classList.add('is-in');
  }

  function select(id) {
    active = id;
    $$('.tab', tabsEl).forEach((t) => {
      const on = t.dataset.id === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    papersEl.setAttribute('aria-labelledby', 'tab-' + id);
    renderPapers();
    T.audio.sfx.coin();
  }

  function init() {
    renderTabs();
    renderPapers();
    T.router.on('tho-tet', renderPapers);
    tabsEl.addEventListener('click', (e) => { const b = e.target.closest('.tab'); if (b && b.dataset.id !== active) select(b.dataset.id); });
    tabsEl.addEventListener('keydown', (e) => {
      const tabs = $$('.tab', tabsEl);
      const i = tabs.findIndex((t) => t.dataset.id === active);
      let n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n < 0) return;
      e.preventDefault(); select(tabs[n].dataset.id); tabs[n].focus();
    });
    papersEl.addEventListener('click', (e) => {
      const b = e.target.closest('.paper__copy');
      if (!b) return;
      const p = T.data.poems[active][+b.dataset.i];
      copyText(p.title + '\n' + p.lines.join('\n') + '\n— Xuân Đoàn Viên', 'Đã sao chép bài thơ!');
    });
  }

  T.poems = { init };
})(window.Tet);
