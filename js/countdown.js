/* Đồng hồ đếm ngược tới 00:00:00 ngày 01/01/2027 (giờ Việt Nam, UTC+7).
   Mỗi giây tính lại từ Date.now() nên luôn đúng thời gian thực, và tải lại trang không làm bộ đếm bị đặt lại. */
(function (T) {
  'use strict';

  const { $, toast } = T.ui;
  const C = T.calendar;
  const els = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  const ticksEl = $('#ticks'), celebEl = $('#celebrate'), clockEl = $('#vnClock');
  const eyebrowEl = $('#cdEyebrow'), titleEl = $('#cdTitle');
  const pillText = $('#heroPillText');
  let timer = 0;
  let finished = false;
  let counting = false;

  function setNum(el, v) {
    if (el.textContent === v) return;
    el.textContent = v;
    if (T.fx.reduce) return;
    el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
  }

  function showFinished(live) {
    finished = true;
    T.state.celebrating = true;
    ticksEl.hidden = true; celebEl.hidden = false;
    eyebrowEl.textContent = 'Năm mới đã đến';
    titleEl.textContent = 'Năm mới ' + C.TARGET_YEAR + ' đã đến';
    pillText.textContent = 'Chúc mừng năm mới ' + C.TARGET_YEAR + '!';
    if (live) {
      T.fx.finale(20000);
      T.audio.sfx.chime();
      toast('CHÚC MỪNG NĂM MỚI ' + C.TARGET_YEAR + '!');
    } else {
      T.fx.finale(8000);
    }
  }

  function render() {
    const now = Date.now();
    clockEl.textContent = C.vnClock(now);
    if (finished) return;

    const diff = C.TARGET_TS - now;
    if (diff <= 0) { showFinished(counting); return; }

    counting = true;
    const sec = Math.floor(diff / 1000);
    const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    setNum(els.d, d < 100 ? C.pad(d) : String(d));
    setNum(els.h, C.pad(h)); setNum(els.m, C.pad(m)); setNum(els.s, C.pad(s));
    pillText.textContent = d > 0 ? 'Còn ' + d + ' ngày nữa là năm mới ' + C.TARGET_YEAR
      : h > 0 ? 'Chỉ còn ' + h + ' giờ ' + m + ' phút nữa là giao thừa!'
      : m > 0 ? 'Chỉ còn ' + m + ' phút ' + s + ' giây nữa là giao thừa!'
      : 'Chỉ còn ' + s + ' giây nữa là giao thừa!';
  }

  function loop() {
    render();
    // Giờ Việt Nam vẫn nhích mỗi giây; riêng bộ đếm ngược đã dừng khi tới mốc.
    timer = setTimeout(loop, 1000 - (Date.now() % 1000) + 5);
  }

  function init() {
    loop();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { clearTimeout(timer); loop(); } });
    $('#fireBtn').addEventListener('click', () => { T.fx.finale(6000); T.audio.sfx.chime(); });
  }

  T.countdown = { init, render };
})(window.Tet);
