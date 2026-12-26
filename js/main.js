/* Khởi tạo toàn bộ trang và luồng: INTRO → bấm BẮT ĐẦU → WEBSITE TẾT. */
(function (T) {
  'use strict';

  const { $, $$, bag, copyText } = T.ui;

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
          { label: 'Nhận lời chúc Tết', primary: true, onClick: () => { T.router.go('loi-chuc'); setTimeout(() => T.wishes.next(), 450); } },
          { label: 'Hái lộc trên cây', onClick: () => T.router.go('hai-loc') }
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

    $('#hero').addEventListener('pointerdown', (e) => {
      if (e.target.closest('button,a')) return;
      T.fx.sparkAt(e.clientX, e.clientY);
    });
  }

  /** Trang chủ: lời chúc ngắn ngẫu nhiên. */
  function initHome() {
    const el = $('#homeWish');
    const pick = bag(T.data.wishes.ngangon.concat(
      T.data.wishes.giadinh.concat(T.data.wishes.banbe, T.data.wishes.haihuoc).filter((s) => s.length <= 130 && s.indexOf('\n') < 0)
    ));
    const set = (animate) => {
      const t = pick();
      if (!animate || T.fx.reduce) { el.textContent = t; return; }
      el.classList.add('is-swap');
      setTimeout(() => { el.textContent = t; el.classList.remove('is-swap'); }, 220);
    };
    set(false);
    $('#homeWishNext').addEventListener('click', () => set(true));
    $('#homeWishCopy').addEventListener('click', () => copyText(el.textContent + '\n— Xuân Đoàn Viên'));
    T.router.on('trang-chu', () => set(false));
  }

  /** Thư của Khánh: sao chép toàn bộ nội dung. */
  function initLetter() {
    $('#letterCopy').addEventListener('click', () => {
      const paras = $$('#letterBody p').map((p) => p.textContent).join('\n\n');
      copyText(paras + '\n\nThân mến,\nKhánh', 'Đã sao chép thư!');
    });
  }

  /** Pháo hoa nền: nhẹ nhàng ở trang chủ, rộn ràng hơn ở khu đếm ngược khi năm mới đã đến. */
  function initAmbient() {
    const sync = (id) => {
      if (id === 'dem-nguoc' && T.state.celebrating) T.fx.setAmbient(true, 1.1);
      else if (id === 'trang-chu') T.fx.setAmbient(true, 3.4);
      else T.fx.setAmbient(false);
    };
    T.router.on('*', sync);
    setInterval(() => sync(T.router.current), 2000);
    sync(T.router.current);
  }

  /* ---------- Intro → website chính ---------- */
  let entered = false;
  function enter() {
    if (entered) return;
    entered = true;
    const intro = $('#intro'), app = $('#app');
    intro.classList.add('is-leaving');
    $('#themeColor').setAttribute('content', '#8f0f1c');

    // Chuyển cảnh: intro mờ dần + phóng nhẹ, website chính hiện ra
    setTimeout(() => {
      document.body.classList.remove('is-intro');
      app.removeAttribute('inert');
      T.fx.enable();
      T.router.start();
      initAmbient();
    }, T.fx.reduce ? 0 : 550);

    setTimeout(() => { intro.hidden = true; document.body.classList.add('is-entered'); }, T.fx.reduce ? 50 : 1500);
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
    T.router.init();
    initHero();
    initHome();
    initLetter();

    const btn = $('#introStart');
    btn.addEventListener('click', enter);
    // Đưa tiêu điểm bàn phím vào nút khi nó đã hiện ra
    setTimeout(() => { if (!entered) btn.focus({ preventScroll: true }); }, T.fx.reduce ? 100 : 3200);
  }

  init();
})(window.Tet);
