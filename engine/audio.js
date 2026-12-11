/**
 * Áudio Ambiente e Efeitos Sonoros Sintetizados (Web Audio API)
 * Zero dependências externas; funciona localmente com botão liga/desliga.
 */
window.GameAudio = (function () {
  let ctx = null;
  let enabled = false;
  let loopTimer = null;
  let chordStep = 0;

  // Progressão suave estilo lo-fi/romance melancólico (Cmaj9 -> Am9 -> Fmaj7 -> G6)
  const chords = [
    [261.63, 329.63, 392.00, 493.88, 587.33],
    [220.00, 261.63, 329.63, 392.00, 493.88],
    [174.61, 220.00, 261.63, 329.63, 440.00],
    [196.00, 246.94, 293.66, 329.63, 440.00]
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playPadChord() {
    if (!enabled || !ctx) return;
    const notes = chords[chordStep % chords.length];
    chordStep++;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const now = ctx.currentTime;
      const peak = idx === 0 ? 0.025 : 0.014;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + 4.6);
    });
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) {
      ensureContext();
      playPadChord();
      loopTimer = setInterval(playPadChord, 4200);
    } else if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    return enabled;
  }

  function playChime(type) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;

    if (type === 'phone') {
      [880, 1174.66].forEach((f, i) => {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.09);
        g.gain.setValueAtTime(0.001, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.05, now + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.32);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.35);
      });
    } else if (type === 'choice') {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.09);
      g.gain.setValueAtTime(0.035, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      g.gain.setValueAtTime(0.018, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  return {
    toggle,
    isEnabled: () => enabled,
    playChime
  };
})();
