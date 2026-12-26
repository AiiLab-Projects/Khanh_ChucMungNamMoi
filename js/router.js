/* Router nội bộ (SPA): mỗi mục là một "view" riêng, chỉ hiện một view tại một thời điểm.
   Không tải lại trang; có hiệu ứng chuyển, hỗ trợ nút Back/Forward qua History API. */
(function (T) {
  'use strict';

  const { $, $$ } = T.ui;
  const HOME = 'trang-chu';
  const views = {};
  const order = [];
  const listeners = {};
  let current = null;
  let started = false;
  let swapTimer = 0;

  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';

  function decorate() {
    $$('.view').forEach((el) => {
      views[el.id] = el; order.push(el.id);
      if (el.id === HOME) return;
      const container = $('.container', el);
      const bar = document.createElement('div');
      bar.className = 'view-bar';
      bar.innerHTML = '<button class="view-bar__back" type="button" data-go="' + HOME + '">' + ARROW + 'Về trang chủ</button>' +
        '<span class="view-bar__crumb">' + el.dataset.title + '</span>';
      container.prepend(bar);
    });
    // Nút "Tiếp theo" để người dùng luôn biết đi đâu tiếp, không bị lạc
    order.forEach((id, i) => {
      if (id === HOME) return;
      const next = order[(i + 1) % order.length];
      const target = next === HOME ? HOME : next;
      const label = target === HOME ? 'Về trang chủ' : views[target].dataset.title;
      const wrap = document.createElement('div');
      wrap.className = 'next-up';
      wrap.innerHTML = '<button class="next-up__btn" type="button" data-go="' + target + '"><small>' + (target === HOME ? 'Hết hành trình' : 'Khám phá tiếp') + '</small><span>' + label + ' →</span></button>';
      $('.container', views[id]).appendChild(wrap);
    });
  }

  function markNav(id) {
    $$('#navLinks a').forEach((a) => {
      if (a.dataset.go === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function emit(id) { (listeners[id] || []).forEach((fn) => fn()); (listeners['*'] || []).forEach((fn) => fn(id)); }

  function show(id) {
    const next = views[id], prev = current && views[current];
    clearTimeout(swapTimer);
    $$('.view.is-leaving').forEach((v) => v.classList.remove('is-leaving'));
    const swap = () => {
      if (prev) prev.classList.remove('is-active', 'is-leaving');
      next.classList.add('is-active');
      current = id;
      window.scrollTo({ top: 0, behavior: 'instant' });
      markNav(id);
      emit(id);
      next.focus({ preventScroll: true });
    };
    if (prev && prev !== next && !T.fx.reduce) {
      prev.classList.remove('is-active'); prev.classList.add('is-leaving');
      swapTimer = setTimeout(swap, 200);
    } else swap();
  }

  /** Chuyển tới view `id`. opts.push = false khi đến từ nút Back/Forward hoặc lần hiển thị đầu tiên. */
  function go(id, opts) {
    opts = opts || {};
    if (!views[id]) id = HOME;
    if (!started) return;
    if (id === current) { window.scrollTo({ top: 0, behavior: T.fx.reduce ? 'auto' : 'smooth' }); return; }
    if (opts.push !== false) {
      try { history.pushState({ view: id }, '', '#' + id); } catch (e) { /* file:// hoặc môi trường chặn pushState */ }
    } else if (opts.replace) {
      try { history.replaceState({ view: id }, '', '#' + id); } catch (e) { /* bỏ qua */ }
    }
    show(id);
    $('#nav').classList.remove('is-open');
    const b = $('#burger'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Mở menu');
  }

  function fromHash() {
    const id = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    return views[id] ? id : HOME;
  }

  /** Gọi sau khi bấm BẮT ĐẦU: hiện view theo địa chỉ hiện tại (mặc định là trang chủ). */
  function start() {
    started = true;
    go(fromHash(), { push: false, replace: true });
  }

  function init() {
    try { history.scrollRestoration = 'manual'; } catch (e) { /* bỏ qua */ }
    decorate();
    // Mọi phần tử có data-go hoặc liên kết # trỏ tới một view đều điều hướng nội bộ
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-go], a[href^="#"]');
      if (!el) return;
      const id = el.dataset.go || el.getAttribute('href').slice(1);
      if (!views[id]) return;
      e.preventDefault();
      go(id);
    });
    window.addEventListener('popstate', () => { if (started) go(fromHash(), { push: false }); });
  }

  T.router = {
    init, start, go,
    get current() { return current; },
    on(id, fn) { (listeners[id] = listeners[id] || []).push(fn); }
  };
})(window.Tet);
