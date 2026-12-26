/* Âm thanh tổng hợp bằng WebAudio: nhạc xuân ngũ cung (giọng Rê) + tiếng pháo, chuông, đồng xu.
   Không cần file nhạc bên ngoài, và chỉ khởi tạo sau khi người dùng bấm nút bật âm thanh. */
(function (T) {
  'use strict';

  let ac = null, master, musicBus, sfxBus, noiseBuf;
  let on = false, timer = 0, nextTime = 0, step = 0;
  const listeners = [];

  const BPM = 92;
  const STEP = 60 / BPM / 2; // nốt móc đơn
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Thang ngũ cung Rê: Rê Mi Fa# La Si (hai quãng tám)
  const SCALE = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83].map(mtof);
  const _ = null;
  // 8 ô nhịp, mỗi ô 8 nốt móc đơn. Số = bậc trong SCALE, null = nghỉ.
  const MELODY = [
    5, _, 6, 5, 3, _, 5, _,
    6, _, 5, 3, 2, _, 0, _,
    3, _, 5, 6, 8, _, 6, _,
    5, 6, 5, 3, 2, _, 3, _,
    8, _, 7, 6, 5, _, 6, _,
    7, _, 6, 5, 3, _, 5, _,
    6, _, 5, 3, 2, 3, 5, _,
    3, _, 2, 0, 2, _, 0, _
  ];

  function ensure() {
    if (ac) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    master = ac.createGain();
    master.gain.value = 0;
    const comp = ac.createDynamicsCompressor();
    master.connect(comp); comp.connect(ac.destination);

    const delay = ac.createDelay(1); delay.delayTime.value = 0.3;
    const fb = ac.createGain(); fb.gain.value = 0.3;
    const wet = ac.createGain(); wet.gain.value = 0.32;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);

    musicBus = ac.createGain(); musicBus.gain.value = 0.9;
    musicBus.connect(master); musicBus.connect(delay);
    sfxBus = ac.createGain(); sfxBus.gain.value = 1;
    sfxBus.connect(master);

    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function pluck(f, t, dur, vel) {
    const o = ac.createOscillator(), o2 = ac.createOscillator();
    const g = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = 'triangle'; o2.type = 'sine';
    o.frequency.setValueAtTime(f * 1.012, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
    o2.frequency.value = f * 2;
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(3600, t);
    lp.frequency.exponentialRampToValueAtTime(800, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ac.createGain(); g2.gain.value = 0.25;
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(musicBus);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function pad(freqs, t, dur) {
    freqs.forEach((f) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.035, t + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(musicBus);
      o.start(t); o.stop(t + dur + 0.05);
    });
  }

  function wood(t, vel, f) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.06);
    g.gain.setValueAtTime(vel, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g); g.connect(musicBus);
    o.start(t); o.stop(t + 0.1);
  }

  function playStep(i, t) {
    const n = MELODY[i];
    if (n !== null) pluck(SCALE[n], t, 1.1, 0.16);
    const inBar = i % 8;
    if (inBar === 0) {
      pad([mtof(50), mtof(57), mtof(66)], t, STEP * 8);
      pluck(mtof(38), t, 1.6, 0.14);
      wood(t, 0.1, 140);
    } else if (inBar === 4) {
      pluck(mtof(45), t, 1.2, 0.09);
    }
    if (inBar % 2 === 0) wood(t, inBar === 0 ? 0.05 : 0.028, 900);
    // Chuông nhỏ đầu mỗi vòng lặp
    if (i === 0) {
      [1, 2.76].forEach((r, k) => bell(mtof(86) * r / 2, t, 1.8 / (k + 1), 0.05));
    }
  }

  function scheduler() {
    while (nextTime < ac.currentTime + 0.45) {
      playStep(step, nextTime);
      nextTime += STEP;
      step = (step + 1) % MELODY.length;
    }
  }

  function bell(f, t, dur, vel) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(sfxBus);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function setOn(v) {
    if (v === on) return on;
    if (v) {
      ensure();
      if (!ac) return false;
      if (ac.state === 'suspended') ac.resume();
      on = true;
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0.5, ac.currentTime, 0.4);
      nextTime = ac.currentTime + 0.12; step = 0;
      timer = setInterval(scheduler, 110);
      scheduler();
    } else {
      on = false;
      clearInterval(timer);
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0, ac.currentTime, 0.12);
    }
    listeners.forEach((fn) => fn(on));
    return on;
  }

  let lastPop = 0;
  const sfx = {
    pop(vol) {
      if (!on) return;
      const now = performance.now();
      if (now - lastPop < 90) return;
      lastPop = now;
      const t = ac.currentTime;
      const src = ac.createBufferSource(); src.buffer = noiseBuf;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = 1400 + Math.random() * 1800; bp.Q.value = 0.6;
      const g = ac.createGain();
      g.gain.setValueAtTime(vol || 0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      src.connect(bp); bp.connect(g); g.connect(sfxBus);
      src.start(t, Math.random() * 0.5); src.stop(t + 0.22);
      wood(t, 0.12, 110);
    },
    chime() {
      if (!on) return;
      const t = ac.currentTime;
      [880, 1318.5, 1760].forEach((f, i) => bell(f, t + i * 0.09, 1.3, 0.09));
    },
    coin() {
      if (!on) return;
      const t = ac.currentTime;
      bell(1568, t, 0.5, 0.07); bell(2093, t + 0.07, 0.7, 0.07);
    }
  };

  T.audio = {
    get on() { return on; },
    toggle() { return setOn(!on); },
    set: setOn,
    onChange(fn) { listeners.push(fn); },
    sfx
  };
})(window.Tet);
