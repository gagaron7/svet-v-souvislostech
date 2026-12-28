/* Jemné zvuky syntetizované přes WebAudio (žádné soubory). */
window.Sound = (function () {
  let ctx = null, muted = false;
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, t0, dur, type, vol) {
    const c = ac(); if (!c || muted) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    const t = c.currentTime + t0;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  const fx = {
    tap() { tone(660, 0, 0.08, 'triangle', 0.05); },
    good() { tone(523, 0, 0.18, 'triangle', 0.1); tone(784, 0.09, 0.28, 'triangle', 0.1); },
    bad() { tone(220, 0, 0.25, 'sine', 0.08); tone(196, 0.1, 0.3, 'sine', 0.06); },
    reveal() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.06, 0.35, 'sine', 0.06)); },
    link() { tone(880, 0, 0.5, 'sine', 0.07); tone(1320, 0.12, 0.6, 'sine', 0.05); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.45, 'triangle', 0.1)); tone(1319, 0.5, 0.8, 'sine', 0.06); },
    unlock() { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.4, 'square', 0.03)); },
    snap() { tone(587, 0, 0.09, 'triangle', 0.07); tone(880, 0.05, 0.12, 'sine', 0.05); },
    shift() { tone(440, 0, 0.14, 'sine', 0.06); tone(554, 0.09, 0.18, 'sine', 0.06); tone(659, 0.18, 0.25, 'triangle', 0.07); },
    humble() { tone(494, 0, 0.16, 'sine', 0.06); tone(659, 0.11, 0.26, 'sine', 0.06); },
    tick() { tone(740, 0, 0.035, 'sine', 0.025); },
    page() { tone(392, 0, 0.06, 'sine', 0.035); tone(523, 0.04, 0.09, 'triangle', 0.04); },
    lupa() { tone(587, 0, 0.11, 'sine', 0.055); tone(880, 0.07, 0.18, 'triangle', 0.065); tone(1175, 0.15, 0.28, 'sine', 0.05); },
    route() { tone(523, 0, 0.14, 'sine', 0.06); tone(659, 0.08, 0.18, 'sine', 0.06); tone(1047, 0.18, 0.36, 'triangle', 0.07); }
  };
  return {
    play(name) { try { fx[name] && fx[name](); } catch (e) {} },
    setMuted(m) { muted = !!m; },
    get muted() { return muted; },
    unlock() { ac(); }
  };
})();
