/* Modal mở phong bao lì xì: rung -> mở nắp -> bung đồng xu & cánh hoa -> hiện thiệp lời chúc. */
(function (T) {
  'use strict';

  const { $ } = T.ui;
  const root = $('#lx');
  const env = $('#lxEnv');
  const tagEl = $('#lxTag');
  const textEl = $('#lxText');
  const actionsEl = $('#lxActions');

  let timers = [];
  let lastFocus = null;
  let opened = false;

  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function reveal() {
    if (root.classList.contains('is-reveal')) return;
    root.classList.add('is-open', 'is-reveal');
    const first = actionsEl.querySelector('button');
    first && first.focus({ preventScroll: true });
  }

  function burst() {
    const r = env.getBoundingClientRect();
    T.fx.lixiBurst(r.left + r.width / 2, r.top + r.height * 0.35);
    T.audio.sfx.chime(); T.audio.sfx.coin();
  }

  /**
   * opts: { tag, text, actions: [{ label, primary, onClick, keepOpen }] }
   */
  function open(opts) {
    clearTimers();
    lastFocus = document.activeElement;
    tagEl.textContent = opts.tag || 'Lộc xuân';
    textEl.textContent = opts.text;
    actionsEl.innerHTML = '';
    (opts.actions || []).forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (a.primary ? 'btn--gold' : 'btn--soft');
      b.textContent = a.label;
      b.addEventListener('click', () => { if (!a.keepOpen) close(); a.onClick && a.onClick(); });
      actionsEl.appendChild(b);
    });

    root.classList.remove('is-shake', 'is-open', 'is-reveal');
    root.classList.add('is-visible');
    root.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('no-scroll');
    opened = true;

    if (T.fx.reduce) { later(reveal, 50); return; }
    later(() => root.classList.add('is-shake'), 350);
    later(() => { root.classList.remove('is-shake'); root.classList.add('is-open'); burst(); }, 1000);
    later(reveal, 1650);
  }

  function close() {
    if (!opened) return;
    opened = false;
    clearTimers();
    root.classList.remove('is-visible', 'is-shake', 'is-open', 'is-reveal');
    root.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('no-scroll');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { close(); return; }
    if (!root.classList.contains('is-reveal') && e.target.closest('.env')) { clearTimers(); root.classList.add('is-open'); burst(); later(reveal, 500); }
  });

  addEventListener('keydown', (e) => {
    if (!opened) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      const f = Array.from(root.querySelectorAll('button')).filter((b) => b.offsetParent !== null);
      if (!f.length) { e.preventDefault(); return; }
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  T.lixi = { open, close };
})(window.Tet);
