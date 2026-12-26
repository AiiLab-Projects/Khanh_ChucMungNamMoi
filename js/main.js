/* Khởi tạo toàn bộ trang. */
(function (T) {
  'use strict';

  const { $, $$, bag, scrollToId } = T.ui;

  T.state = { year: T.calendar.TARGET_YEAR, canChi: T.calendar.canChi(T.calendar.TARGET_YEAR), celebrating: false };

  /** Cập nhật mọi chỗ hiển thị năm / can chi / linh vật của năm mới. */
  T.theme = {
    apply() {
      const t = T.state, cc = t.canChi;
      $$('.js-canchi').forEach((e) => { e.textContent = cc.name; });
      $$('.js-year').forEach((e) => { e.textContent = t.year; });
      $$('.js-animal').forEach((e) => { e.textContent = cc.animal; });
      const art = $('#mascotArt');
      if (cc.chi === 'Mùi') {
        art.innerHTML = '<svg viewBox="0 0 400 440" role="img" aria-label="Linh vật năm ' + cc.name + ': chú dê mặc áo xanh ôm bao lì xì"><use href="#i-goat"/></svg>';
      } else {
        art.innerHTML = '<span class="mascot__emoji" role="img" aria-label="Linh vật năm ' + cc.name + ': ' + cc.animal + '">' + cc.emoji + '</span>';
      }
      document.title = 'Chúc Mừng Năm Mới ' + cc.name + ' ' + t.year + ' – Xuân Đoàn Viên';
    }
  };

  function initHero() {
    const intro = bag(Object.keys(T.data.wishes).reduce((a, k) => a.concat(T.data.wishes[k]), []).filter((s) => s.length <= 130 && s.indexOf('\n') < 0));

    $('#ctaStart').addEventListener('click', () => {
      T.lixi.open({
        tag: 'Lì xì đầu năm',
        text: intro(),
        actions: [
          { label: 'Nhận lời chúc Tết', primary: true, onClick: () => { scrollToId('loi-chuc'); setTimeout(() => T.wishes.next(), 500); } },
          { label: 'Hái lộc trên cây', onClick: () => scrollToId('hai-loc') }
        ]
      });
    });

    const mascot = $('#mascot'), bubble = $('#mascotBubble');
    let bubbleTimer = 0;
    mascot.addEventListener('click', () => {
      const r = mascot.getBoundingClientRect();
      T.fx.lixiBurst(r.left + r.width / 2, r.top + r.height * 0.4);
      T.audio.sfx.coin();
      bubble.textContent = T.wishes.randomShort();
      bubble.classList.add('is-on');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove('is-on'), 3200);
    });

    $('#trang-chu').addEventListener('pointerdown', (e) => {
      if (e.target.closest('button,a')) return;
      T.fx.sparkAt(e.clientX, e.clientY);
    });
  }

  /** Pháo hoa nền: nhẹ nhàng ở hero, rộn ràng hơn ở khu đếm ngược khi năm mới đã đến. */
  function initAmbient() {
    if (!('IntersectionObserver' in window)) return;
    const vis = { hero: false, cd: false };
    const update = () => {
      if (vis.cd && T.state.celebrating) T.fx.setAmbient(true, 1.1);
      else if (vis.hero) T.fx.setAmbient(true, 3.4);
      else T.fx.setAmbient(false);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { vis[e.target.id === 'trang-chu' ? 'hero' : 'cd'] = e.intersectionRatio > 0.25; });
      update();
    }, { threshold: [0, 0.25, 0.5] });
    io.observe($('#trang-chu')); io.observe($('#dem-nguoc'));
    setInterval(update, 2000);
  }

  function init() {
    T.theme.apply();
    T.decor.initBranches();
    T.decor.initSparkles();
    T.ui.initNav();
    T.ui.initReveal();
    T.ui.initSound();
    T.wishes.init();
    T.poems.init();
    T.couplets.init();
    T.tree.init();
    T.countdown.init();
    T.theme.apply();
    initHero();
    initAmbient();
  }

  init();
})(window.Tet);
