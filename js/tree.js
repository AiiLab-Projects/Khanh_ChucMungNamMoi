/* HÁI LỘC ĐẦU XUÂN: cây mai / đào với các bao lì xì treo trên cành, mở ra lời chúc may mắn. */
(function (T) {
  'use strict';

  const { $, $$, bag, copyText, toast } = T.ui;
  const VBW = 800, VBH = 620;

  const BRANCHES = [
    { d: [400, 620, 402, 560, 392, 500, 400, 430], w: 42, n: 0 },
    { d: [400, 450, 380, 400, 300, 380, 220, 330], w: 22, n: 14 },
    { d: [400, 440, 430, 390, 520, 370, 600, 310], w: 22, n: 14 },
    { d: [400, 430, 400, 340, 410, 260, 400, 140], w: 16, n: 10 },
    { d: [301, 374, 260, 330, 200, 330, 150, 250], w: 12, n: 9 },
    { d: [220, 330, 180, 300, 120, 280, 90, 200], w: 9, n: 8 },
    { d: [515, 361, 580, 340, 650, 330, 700, 260], w: 12, n: 9 },
    { d: [600, 310, 650, 280, 700, 220, 730, 150], w: 9, n: 8 },
    { d: [403, 324, 360, 280, 300, 240, 260, 160], w: 10, n: 9 },
    { d: [405, 300, 450, 260, 510, 220, 560, 130], w: 10, n: 9 },
    { d: [404, 207, 380, 170, 350, 120, 330, 80], w: 7, n: 6 },
    { d: [404, 200, 430, 160, 460, 110, 480, 70], w: 7, n: 6 }
  ];

  // Vị trí treo bao lì xì (toạ độ trong viewBox của cây)
  const SPOTS = [
    [92, 202], [150, 252], [262, 162], [330, 84], [220, 332],
    [482, 72], [562, 132], [730, 152], [700, 262], [600, 312]
  ];
  const DELAYS = [-0.4, -1.8, -2.6, -0.9, -3.1, -1.3, -2.2, -0.2, -2.9, -1.6];

  const treeEl = $('#tree');
  const countEl = $('#treeCount');
  const catKeys = Object.keys(T.data.lixiCategories);
  const bags = {};
  catKeys.forEach((k) => { bags[k] = bag(T.data.lixiCategories[k].messages); });

  let flowerId = 'i-mai';
  let items = [];
  let picked = 0;

  function sceneSVG() {
    const g = T.decor.branchesSVG(BRANCHES, flowerId, 11, { size: 34, leaves: true });
    return '<svg class="tree__svg" viewBox="0 0 ' + VBW + ' ' + VBH + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<circle cx="660" cy="104" r="104" fill="#ffd54a" opacity=".22"/><circle cx="660" cy="104" r="68" fill="#ffd54a" opacity=".9"/>' +
      '<g fill="#fff" opacity=".7"><ellipse cx="150" cy="90" rx="62" ry="16"/><ellipse cx="190" cy="76" rx="40" ry="14"/><ellipse cx="520" cy="46" rx="54" ry="13"/><ellipse cx="560" cy="34" rx="32" ry="11"/></g>' +
      '<path d="M0 500C130 440 250 480 390 510C530 540 650 470 800 500V620H0Z" fill="#9ad37f"/>' +
      '<path d="M0 556C160 514 300 556 440 566C580 576 700 536 800 556V620H0Z" fill="#3f9a4e"/>' +
      '<path d="M340 622C380 604 386 586 388 560L412 560C414 586 420 604 462 622Z" fill="#5a2d12"/>' +
      '<g fill="none" stroke="#5a2d12" stroke-linecap="round">' + g.wood + '</g>' +
      '<g fill="none" stroke="#7b4620" stroke-linecap="round" stroke-width="3" opacity=".55" transform="translate(-3 0)">' + BRANCHES.slice(0, 4).map((b) => '<path d="M' + b.d[0] + ' ' + b.d[1] + 'C' + b.d.slice(2).join(' ') + '"/>').join('') + '</g>' +
      '<g fill="#2f8a3a">' + g.leaves + '</g>' +
      '<g fill="#d9480f">' + g.buds + '</g>' +
      '<g id="treeFlowers">' + g.flowers + '</g>' +
      '<g fill="#2c8a4b" opacity=".9"><path d="M60 560l6-26 8 26zM90 566l4-20 6 20zM700 566l6-26 8 26zM730 560l4-22 7 22z"/></g>' +
      '</svg>';
  }

  function shuffleCats() {
    const arr = [];
    catKeys.forEach((k) => { arr.push(k, k); });
    for (let i = arr.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr.slice(0, SPOTS.length);
  }

  function updateCount() {
    countEl.textContent = 'Đã hái ' + picked + ' / ' + items.length + ' lộc';
  }

  function render() {
    treeEl.innerHTML = sceneSVG();
    const cats = shuffleCats();
    items = SPOTS.map((p, i) => {
      const k = cats[i];
      return { cat: k, label: T.data.lixiCategories[k].label, text: bags[k](), opened: false, x: p[0], y: p[1] };
    });
    picked = 0;
    const frag = document.createDocumentFragment();
    items.forEach((it, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lx-tree';
      b.dataset.i = i;
      b.style.left = (it.x / VBW * 100).toFixed(2) + '%';
      b.style.top = (it.y / VBH * 100).toFixed(2) + '%';
      b.style.setProperty('--d', DELAYS[i] + 's');
      b.style.setProperty('--dur', (3.2 + (i % 4) * 0.45).toFixed(2) + 's');
      b.setAttribute('aria-label', 'Phong bao lì xì số ' + (i + 1) + ', chưa mở');
      b.innerHTML = '<i class="lx-tree__cord"></i><svg viewBox="0 0 80 112"><use href="#i-lixi"/></svg>';
      frag.appendChild(b);
    });
    treeEl.appendChild(frag);
    updateCount();
  }

  function setFlower(id) {
    flowerId = id;
    $$('#treeFlowers .fl', treeEl).forEach((u) => u.setAttribute('href', '#' + id));
    $$('.switch button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.tree === id)));
    treeEl.dataset.flower = id;
  }

  function openItem(btn) {
    const it = items[+btn.dataset.i];
    if (it.opened) return;
    it.opened = true; picked++;
    btn.classList.add('is-opened');
    btn.disabled = true;
    btn.setAttribute('aria-label', 'Phong bao lì xì số ' + (+btn.dataset.i + 1) + ', đã mở: ' + it.label);
    updateCount();

    const done = picked === items.length;
    const actions = [
      done
        ? { label: 'Treo lộc mới', primary: true, onClick: () => { render(); setFlower(flowerId); } }
        : { label: 'Hái thêm lộc', primary: true },
      { label: 'Sao chép', keepOpen: true, onClick: () => copyText('Lộc xuân – ' + it.label + ': ' + it.text + '\n— Xuân Đoàn Viên', 'Đã sao chép lộc xuân!') }
    ];
    T.lixi.open({ tag: 'Lộc ' + it.label.toLowerCase(), text: it.text, actions });
    if (done) setTimeout(() => toast('Bạn đã hái trọn lộc xuân! Chúc bạn năm mới vạn sự như ý.'), 3200);
  }

  function init() {
    render();
    setFlower('i-mai');
    treeEl.addEventListener('click', (e) => {
      const b = e.target.closest('.lx-tree');
      if (b) openItem(b);
    });
    $('#treeReset').addEventListener('click', () => { render(); setFlower(flowerId); toast('Đã treo những bao lì xì mới lên cây.'); });
    $$('.switch button').forEach((b) => b.addEventListener('click', () => setFlower(b.dataset.tree)));

    const sc = $('#treeScroll');
    const center = () => { sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2; };
    center();
    addEventListener('load', center);
    // Khu vực bị ẩn lúc khởi tạo nên cần căn giữa lại mỗi khi người dùng mở view này
    T.router.on('hai-loc', center);
  }

  T.tree = { init };
})(window.Tet);
