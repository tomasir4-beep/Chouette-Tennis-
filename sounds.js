// Bruitages synthétisés : aucun fichier audio, donc rien à télécharger et tout marche hors ligne
(function () {
  let ctx, out;

  function audio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      out = ctx.createGain();
      out.gain.value = 0.7;
      out.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') Promise.resolve(ctx.resume()).catch(() => {});
    return ctx;
  }

  // Une note qui glisse de "from" à "to" Hz, avec attaque et extinction douces
  function note(from, to, at, dur, vol, o = {}) {
    const c = audio(), t = c.currentTime + at;
    const osc = c.createOscillator(), gain = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + dur);
    if (o.wobble) { // léger tremblement, pour le côté dessin animé
      const lfo = c.createOscillator(), depth = c.createGain();
      lfo.frequency.value = 11;
      depth.gain.value = o.wobble;
      lfo.connect(depth);
      depth.connect(osc.frequency);
      lfo.start(t);
      lfo.stop(t + dur);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + (o.attack || 0.008));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  const bubble = (f, at, vol = 0.35) => note(f, f * 2.8, at, 0.09, vol);
  // Lame de xylophone : la note, plus une harmonique très brève pour le « toc »
  const mallet = (f, at, vol = 0.3) => { note(f, f, at, 0.28, vol); note(f * 4, f * 4, at, 0.05, vol * 0.25); };
  const hoot = (from, to, at, dur) => note(from, to, at, dur, 0.4, { attack: 0.035, wobble: from * 0.015 });
  const pick = list => list[Math.floor(Math.random() * list.length)];

  // k : la hauteur monte avec la série de bonnes réponses
  const STYLES = {
    bulles: {
      good: k => pick([
        () => { bubble(300 * k, 0); bubble(450 * k, 0.09); note(1760 * k, 1760 * k, 0.18, 0.14, 0.1); },
        () => { bubble(330 * k, 0); bubble(420 * k, 0.07); bubble(560 * k, 0.14); },
        () => { note(480 * k, 1500 * k, 0, 0.2, 0.25); note(2090 * k, 2090 * k, 0.2, 0.12, 0.08); }
      ])(),
      bad: () => pick([
        () => { note(420, 130, 0, 0.22, 0.4); note(190, 105, 0.21, 0.12, 0.35); },
        () => { note(330, 240, 0, 0.13, 0.3, { type: 'triangle' }); note(280, 150, 0.15, 0.24, 0.3, { type: 'triangle', wobble: 9 }); }
      ])(),
      tap: k => bubble(260 * k, 0, 0.2),
      win: () => { [300, 380, 470, 600].forEach((f, i) => bubble(f, i * 0.08)); note(1900, 1900, 0.34, 0.3, 0.12); },
      end: () => { bubble(280, 0, 0.22); bubble(330, 0.14, 0.22); }
    },
    xylo: {
      good: k => pick([[523, 784], [659, 880], [523, 659, 784]]).forEach((f, i) => mallet(f * k, i * 0.08)),
      bad: () => { mallet(330, 0, 0.25); mallet(262, 0.15, 0.25); },
      tap: k => mallet(523 * k, 0, 0.16),
      win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => mallet(f, i * 0.09)),
      end: () => { mallet(392, 0, 0.22); mallet(523, 0.15, 0.22); }
    },
    chouette: {
      good: k => pick([
        () => { hoot(500 * k, 560 * k, 0, 0.14); hoot(590 * k, 760 * k, 0.17, 0.26); },
        () => [1, 1.12, 1.26].forEach((m, i) => hoot(500 * k * m, 550 * k * m, i * 0.12, 0.1))
      ])(),
      bad: () => { hoot(470, 350, 0, 0.3); hoot(340, 400, 0.34, 0.18); },
      tap: k => note(900 * k, 1300 * k, 0, 0.06, 0.14),
      win: () => { hoot(500, 560, 0, 0.12); hoot(500, 560, 0.15, 0.12); hoot(600, 900, 0.31, 0.35); note(1400, 2000, 0.45, 0.08, 0.1); note(1600, 2300, 0.56, 0.08, 0.1); },
      end: () => hoot(480, 430, 0, 0.3)
    }
  };

  window.SFX = {
    names: { bulles: '🫧 Bulles', xylo: '🎶 Xylophone', chouette: '🦉 Chouette', off: '🔇 Aucun' },
    // event : good, bad, tap, win, end ; step : rang dans la série de réussites
    play(style, event, step = 1) {
      const set = STYLES[style];
      if (!set) return;
      const k = Math.pow(2, Math.min(Math.max(step - 1, 0), 7) / 12);
      try { set[event](k); } catch (e) { /* pas de son sur cet appareil */ }
    }
  };
})();
