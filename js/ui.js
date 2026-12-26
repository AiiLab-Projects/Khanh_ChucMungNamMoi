/* Tiện ích giao diện dùng chung: điều hướng, cuộn, thông báo, sao chép, chia sẻ, nút âm thanh. */
(function (T) {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  /** Túi xáo trộn: duyệt hết mọi phần tử rồi mới lặp lại, và không bao giờ trùng phần tử vừa ra. */
  function bag(items) {
    let queue = [], lastItem;
    return function next() {
      if (!queue.length) {
        queue = items.slice();
        for (let i = queue.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [queue[i], queue[j]] = [queue[j], queue[i]]; }
        if (queue.length > 1 && queue[queue.length - 1] === lastItem) queue.unshift(queue.pop());
      }
      lastItem = queue.pop();
      return lastItem;
    };
  }

  /* ---------- Thông báo nhỏ ---------- */
  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  /* ---------- Sao chép ---------- */
  async function copyText(text, okMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else throw new Error('fallback');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      if (!ok) { toast('Không thể sao chép tự động, hãy bôi đen và sao chép thủ công.'); return false; }
    }
    toast(okMsg || 'Đã sao chép! Hãy gửi cho người thương nhé.');
    return true;
  }

  /* ---------- Chia sẻ ---------- */
  const isHttp = /^https?:$/.test(location.protocol);

  function shareLinks(text) {
    const url = isHttp ? location.href.split('#')[0] : '';
    const full = text + '\n— Xuân Đoàn Viên';
    const links = [];
    if (url) links.push({ label: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '&quote=' + encodeURIComponent(full) });
    links.push({ label: 'Telegram', href: 'https://t.me/share/url?url=' + encodeURIComponent(url || 'https://t.me') + '&text=' + encodeURIComponent(full) });
    links.push({ label: 'Email', href: 'mailto:?subject=' + encodeURIComponent('Lời chúc năm mới') + '&body=' + encodeURIComponent(full) });
    links.push({ label: 'Tin nhắn SMS', href: 'sms:?&body=' + encodeURIComponent(full) });
    return links;
  }

  async function share(button, menu, text) {
    const full = text + '\n— Xuân Đoàn Viên';
    if (navigator.share) {
      try { await navigator.share(Object.assign({ title: 'Lời chúc năm mới', text: full }, isHttp ? { url: location.href.split('#')[0] } : {})); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    menu.innerHTML = '';
    shareLinks(text).forEach((l) => {
      const a = document.createElement('a');
      a.href = l.href; a.target = '_blank'; a.rel = 'noopener'; a.role = 'menuitem'; a.textContent = l.label;
      menu.appendChild(a);
    });
    const c = document.createElement('button');
    c.type = 'button'; c.role = 'menuitem'; c.textContent = 'Sao chép lời chúc';
    c.addEventListener('click', () => { copyText(full); closeMenu(); });
    menu.appendChild(c);
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    const first = menu.querySelector('a,button'); first && first.focus();

    function closeMenu() { menu.hidden = true; button.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc, true); }
    function outside(e) { if (!menu.contains(e.target) && e.target !== button && !button.contains(e.target)) closeMenu(); }
    function esc(e) { if (e.key === 'Escape') { closeMenu(); button.focus(); } }
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', esc, true);
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); }, { once: true });
  }

  /* ---------- Cuộn mượt tới mục ---------- */
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: T.fx.reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- Điều hướng ---------- */
  function initNav() {
    const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
    const sections = $$('main > section[id]');
    const anchors = $$('a', links);

    const onScroll = () => {
      nav.classList.toggle('is-scrolled', scrollY > 24);
      const top = $('#toTop');
      const show = scrollY > 700;
      if (top.hidden === show) top.hidden = !show;
      top.classList.toggle('is-on', show);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        anchors.forEach((a) => {
          const on = a.getAttribute('href') === '#' + en.target.id;
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    const setMenu = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
      nav.classList.toggle('is-open', open);
    };
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false); });

    $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: T.fx.reduce ? 'auto' : 'smooth' }));
  }

  /* ---------- Hiện dần khi cuộn tới ---------- */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Nút âm thanh ---------- */
  function initSound() {
    const btn = $('#soundBtn');
    const sync = (on) => {
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Tắt nhạc xuân' : 'Bật nhạc xuân');
      $('.sound__label', btn).textContent = on ? 'Đang phát' : 'Nhạc xuân';
    };
    T.audio.onChange(sync);
    btn.addEventListener('click', () => {
      const on = T.audio.toggle();
      if (on) { T.audio.sfx.chime(); toast('Nhạc xuân đã bật. Bấm lại để tắt.'); }
      else toast('Đã tắt âm thanh.');
    });
  }

  T.ui = { $, $$, pick, bag, toast, copyText, share, scrollToId, initNav, initReveal, initSound };
})(window.Tet);
