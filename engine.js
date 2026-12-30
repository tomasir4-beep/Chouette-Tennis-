// Moteur de l'application : navigation, fiches, jeux, progression
(function () {
  'use strict';

  const SUBJECTS = {
    maths: ['Maths', '📐', '#6d4aff'], francais: ['Français', '📚', '#e8507e'], histoire: ['Histoire', '🏰', '#c9772b'],
    geo: ['Géographie', '🌍', '#1f9d8a'], emc: ['EMC', '⚖️', '#4f6bd8'], svt: ['SVT', '🧬', '#3a9e4b'],
    physique: ['Physique-Chimie', '⚗️', '#2b86d9'], techno: ['Technologie', '🤖', '#64748b'], snt: ['SNT', '💻', '#0e8fb0'],
    ses: ['SES', '📈', '#b4579e'], anglais: ['Anglais', '💂', '#d6454f'], allemand: ['Allemand', '🥨', '#b88400'],
    espagnol: ['Espagnol', '💃', '#e2622b'], latin: ['Latin', '🏛️', '#8d5bb5'], arts: ['Arts et musique', '🎨', '#d9488f']
  };
  const LEVELS = { '4e': '4ᵉ', '3e': '3ᵉ', '2de': '2ᵈᵉ' };
  const KEY = 'chouette-revision-v1';
  const app = document.getElementById('app');

  // ---------- Index du contenu ----------
  const chapters = new Map();
  for (const pack of REV.packs) {
    for (const c of pack.chapters) {
      c.level = pack.level;
      c.subject = pack.subject;
      c.quiz.forEach((q, i) => { q.id = c.id + '#' + i; q.chapter = c; });
      chapters.set(c.id, c);
    }
  }
  const list = (level, subject) => [...chapters.values()].filter(c => c.level === level && (!subject || c.subject === subject));
  const findQuestion = id => {
    const [cid, i] = id.split('#');
    return chapters.get(cid)?.quiz[+i];
  };

  // ---------- Sauvegarde locale ----------
  const fresh = () => ({ level: '4e', xp: 0, stars: {}, wrong: [], days: [], badges: [], games: 0, best: 0, sound: 'bulles', name: '', hidden: [] });
  let S = fresh();
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* stockage indisponible */ }
  if (typeof S.sound === 'boolean') S.sound = S.sound ? 'bulles' : 'off'; // ancienne sauvegarde
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible */ } };

  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function streak() {
    const d = new Date();
    if (!S.days.includes(dayKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (S.days.includes(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const rank = () => {
    const names = ['Oisillon', 'Chouette curieuse', 'Hibou futé', 'Grand-duc', 'Sage de la forêt', 'Légende'];
    const n = Math.floor(S.xp / 300);
    return { level: n + 1, name: names[Math.min(n, names.length - 1)], pct: (S.xp % 300) / 3 };
  };

  const BADGES = [
    ['first', '🐣', 'Premier envol', 'Terminer un jeu', () => S.games >= 1],
    ['ten', '🎮', 'Accro', 'Terminer 10 jeux', () => S.games >= 10],
    ['perfect', '💎', 'Sans faute', 'Obtenir 3 étoiles', () => Object.values(S.stars).includes(3)],
    ['stars30', '🌟', 'Pluie d’étoiles', 'Cumuler 30 étoiles', () => Object.values(S.stars).reduce((a, b) => a + b, 0) >= 30],
    ['streak3', '🔥', 'En feu', '3 jours de suite', () => streak() >= 3],
    ['streak7', '🚀', 'Inarrêtable', '7 jours de suite', () => streak() >= 7],
    ['xp1000', '🏆', 'Champion', 'Atteindre 1000 XP', () => S.xp >= 1000],
    ['poly', '🌈', 'Touche-à-tout', 'Jouer dans 5 matières', () => new Set(Object.keys(S.stars).map(id => chapters.get(id)?.subject).filter(Boolean)).size >= 5],
    ['sprint', '⚡', 'Éclair', '10 bonnes réponses au sprint', () => S.best >= 10]
  ];
  function checkBadges() {
    for (const [id, em, name, , test] of BADGES) {
      if (!S.badges.includes(id) && test()) { S.badges.push(id); toast(em + ' Badge gagné : ' + name); }
    }
    save();
  }

  // ---------- Outils ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Espaces insécables avant la ponctuation double, pour éviter un « ? » seul à la ligne
  const typo = s => String(s).replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  // Questions des matières que l'élève suit (toutes si tout est masqué)
  const myPool = () => {
    const mine = list(S.level).filter(c => !S.hidden.includes(c.subject));
    return (mine.length ? mine : list(S.level)).flatMap(c => c.quiz);
  };
  // Mise en forme minimale : **gras** et puces "- "
  function rich(s) {
    let html = '', inList = false;
    for (const raw of typo(s).split('\n')) {
      const bullet = raw.startsWith('- ');
      const line = esc(bullet ? raw.slice(2) : raw).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      if (bullet && !inList) { html += '<ul>'; inList = true; }
      if (!bullet && inList) { html += '</ul>'; inList = false; }
      if (bullet) html += `<li>${line}</li>`; else if (line) html += `<p>${line}</p>`;
    }
    return html + (inList ? '</ul>' : '');
  }
  const shuffle = a => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const art = key => ART[key] ? `<div class="art">${ART[key]}</div>` : '';
  const stars = n => `<span class="stars" aria-label="${n} étoiles sur 3">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;

  function toast(msg) {
    const t = el(`<div class="toast" role="status">${esc(msg)}</div>`);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
  function confetti() {
    const set = ['🎉', '⭐', '✨', '🎊', '💜'];
    for (let i = 0; i < 36; i++) {
      const c = el(`<span class="confetti" aria-hidden="true">${set[i % set.length]}</span>`);
      c.style.left = Math.random() * 95 + 'vw';
      c.style.animationDuration = 1.6 + Math.random() * 1.8 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3600);
    }
  }
  const sfx = (event, step) => SFX.play(S.sound, event, step);

  // ---------- Navigation (le bouton retour d'Android suit l'historique) ----------
  let timer = null;
  const go = hash => { if (location.hash === hash) render(); else location.hash = hash; };
  function render() {
    clearInterval(timer);
    document.querySelectorAll('.dock').forEach(d => d.remove());
    app.style.paddingBottom = '';
    const [page, a] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const views = { subject: viewSubject, sheet: viewSheet, quiz: startChapter, cards: viewCards, theme: startTheme, daily: startDaily,redo: startRedo, sprint: startSprint, trophies: viewTrophies, search: viewSearch, settings: viewSettings };
    (views[page] || viewHome)(a);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', render);

  function screen(title, body) {
    app.innerHTML = `<header class="top"><button class="iconbtn" aria-label="Retour">←</button><h1>${esc(title)}</h1></header>${body}`;
    app.querySelector('.top button').onclick = () => history.length > 1 ? history.back() : go('#');
  }
  function dock(html, cls) {
    document.querySelectorAll('.dock').forEach(d => d.remove());
    const d = el(`<div class="dock ${cls || ''}"><div>${html}</div></div>`);
    document.body.appendChild(d);
    return d;
  }

  // ---------- Accueil ----------
  function viewHome() {
    const r = rank(), n = streak();
    const hello = S.name ? `Salut ${esc(S.name)}\u00a0!` : 'Salut, moi c’est Pio\u00a0!';
    const line = n > 1 ? `${n} jours d’affilée, tu es en feu\u00a0! 🔥` : 'Une petite mission aujourd’hui\u00a0? 10 questions et c’est plié.';
    const available = Object.keys(SUBJECTS).filter(s => list(S.level, s).length);
    const followed = available.filter(s => !S.hidden.includes(s));
    const subjects = followed.length ? followed : available;
    app.innerHTML = `
      <header class="top"><h1>Chouette Révision</h1>
        <button class="iconbtn" data-go="#/search" aria-label="Chercher">🔎</button>
        <button class="iconbtn" data-go="#/trophies" aria-label="Trophées">🏆</button>
        <button class="iconbtn" data-go="#/settings" aria-label="Réglages">⚙️</button>
      </header>
      <div class="hello"><div class="owl">${ART.owl('happy')}</div><div class="bubble"><b>${hello}</b><br>${line}</div></div>
      <div class="chips"><div class="chip"><b>${S.xp}</b>XP</div><div class="chip"><b>🔥 ${n}</b>jours</div><div class="chip"><b>${r.level}</b>${esc(r.name)}</div></div>
      <div class="bar" title="Progression vers le niveau suivant"><i style="width:${r.pct}%"></i></div>
      <div class="tabs">${Object.entries(LEVELS).map(([k, v]) => `<button data-level="${k}" aria-pressed="${k === S.level}">${v}</button>`).join('')}</div>
      <div class="duo">
        <button class="tile" data-go="#/daily" style="background:#ff6b9a"><span class="em">🎯</span><b>Mission du jour</b><small>10 questions surprise</small></button>
        <button class="tile" data-go="#/sprint" style="background:#ff8a3d"><span class="em">⚡</span><b>Sprint 60 s</b><small>Record : ${S.best}</small></button>
      </div>
      ${S.wrong.length ? `<button class="row" data-go="#/redo"><span class="em">🩹</span><span class="grow"><b>Revoir mes erreurs</b><small>${S.wrong.length} question(s) à apprivoiser</small></span></button>` : ''}
      <h2>Mes matières</h2>
      <div class="duo">${subjects.map(s => {
        const [name, em, color] = SUBJECTS[s], cs = list(S.level, s);
        const got = cs.reduce((t, c) => t + (S.stars[c.id] || 0), 0);
        return `<button class="tile" data-go="#/subject/${s}" style="background:${color}"><span class="em">${em}</span><b>${name}</b><small>${cs.length} chapitres · ★ ${got}/${cs.length * 3}</small></button>`;
      }).join('') || '<p>Le contenu n’est pas chargé.</p>'}</div>
      <button class="row" data-go="#/settings"><span class="em">🎒</span><span class="grow"><b>Choisir mes matières</b><small>Masque celles que tu ne suis pas</small></span></button>`;
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { S.level = b.dataset.level; save(); render(); });
  }
  app.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });

  const chapterRow = (c, extra) => `<button class="row" data-go="#/sheet/${c.id}"><span class="em">${esc(c.emoji)}</span><span class="grow"><b>${esc(c.title)}</b><small>${extra || ''}${stars(S.stars[c.id] || 0)}</small></span></button>`;

  // Thématique choisie par matière et niveau ('' = toutes), gardée le temps de la session
  const chosen = {};
  function viewSubject(s) {
    if (!SUBJECTS[s]) return viewHome();
    const all = list(S.level, s);
    const themes = [...new Set(all.map(c => c.theme || 'Autres'))];
    const key = S.level + '/' + s;
    const current = themes.includes(chosen[key]) ? chosen[key] : '';
    const shown = current ? [current] : themes;
    screen(`${SUBJECTS[s][1]} ${SUBJECTS[s][0]} · ${LEVELS[S.level]}`, `
      <label class="note" for="theme">Que veux-tu travailler ?</label>
      <select class="field" id="theme"><option value="">Tout le programme</option>${themes.map(t => `<option${t === current ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
      <button class="btn" id="train">🎯 M’entraîner sur ${current ? 'ce thème' : 'toute la matière'}</button>
      ${shown.map(t => `<h2>${esc(t)}</h2>${all.filter(c => (c.theme || 'Autres') === t).map(c => chapterRow(c)).join('')}`).join('')}`);
    app.querySelector('#theme').onchange = e => { chosen[key] = e.target.value; viewSubject(s); };
    app.querySelector('#train').onclick = () => go('#/theme/' + s);
  }
  function startTheme(s) {
    const t = chosen[S.level + '/' + s];
    const pool = list(S.level, s).filter(c => !t || (c.theme || 'Autres') === t).flatMap(c => c.quiz);
    if (!pool.length) return viewHome();
    play({ title: t || SUBJECTS[s][0], questions: shuffle(pool).slice(0, 10) });
  }

  // ---------- Fiche de révision ----------
  function viewSheet(id) {
    const c = chapters.get(id);
    if (!c) return viewHome();
    const s = c.sheet;
    const box = (cls, title, html) => html ? `<section class="card ${cls}"><h3>${title}</h3>${html}</section>` : '';
    screen(`${c.emoji} ${c.title}`, `
      ${art(c.art)}
      <div class="hook">${rich(s.hook)}</div>
      ${s.blocks.map(b => box('', esc(b.h), rich(b.t))).join('')}
      ${box('example', '🔍 Exemple', s.example && rich(s.example))}
      ${box('keys', '✅ À retenir', '<ul>' + s.keys.map(k => `<li>${esc(k)}</li>`).join('') + '</ul>')}
      ${box('trap', '🚨 Le piège', s.trap && rich(s.trap))}
      ${box('tip', '💡 L’astuce de Pio', s.tip && rich(s.tip))}
      <h2>🎬 Pour voir en vidéo</h2>
      ${c.videos.map(v => `<a class="card video" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.q)}"><span>▶️</span><span><b>${esc(v.label)}</b><br><small class="note">Recherche YouTube · connexion internet nécessaire</small></span></a>`).join('')}`);
    const d = dock(`<div class="pair"><button class="btn alt">🃏 Cartes</button><button class="btn">🎮 Jouer</button></div>`);
    const [cards, play] = d.querySelectorAll('button');
    cards.onclick = () => go('#/cards/' + id);
    play.onclick = () => go('#/quiz/' + id);
  }

  // ---------- Cartes mémo ----------
  function solution(q) {
    if (q.type === 'qcm') return q.a[0];
    if (q.type === 'vf') return q.ok ? 'Vrai' : 'Faux';
    if (q.type === 'input') return q.ok[0];
    if (q.type === 'match') return q.pairs.map(p => p[0] + ' → ' + p[1]).join('\n');
    return q.items.join(' → ');
  }
  function viewCards(id) {
    const c = chapters.get(id);
    if (!c) return viewHome();
    let queue = shuffle(c.quiz), back = false, known = 0;
    screen('🃏 Cartes mémo', '<p class="note center" id="left"></p><button class="flip" id="card"></button>');
    const card = app.querySelector('#card');
    const show = () => {
      if (!queue.length) { confetti(); toast('Paquet terminé ! 🎉'); return history.back(); }
      const q = queue[0];
      app.querySelector('#left').textContent = `${queue.length} carte(s) restante(s) · ${known} maîtrisée(s)`;
      card.className = 'flip' + (back ? ' back' : '');
      card.innerHTML = back ? `<b>${esc(solution(q))}</b><p>${esc(q.why || '')}</p>` : `<div>${esc(q.type === 'vf' ? 'Vrai ou faux ?\n' + q.q : q.q)}</div><p class="note">Touche pour retourner</p>`;
      void card.offsetWidth;
      if (!back) return dock('<button class="btn">Retourner la carte</button>').querySelector('button').onclick = flip;
      const d = dock('<div class="pair"><button class="btn alt">🔁 À revoir</button><button class="btn">👍 Je sais</button></div>');
      const [again, ok] = d.querySelectorAll('button');
      again.onclick = () => { queue.push(queue.shift()); back = false; show(); };
      ok.onclick = () => { queue.shift(); known++; back = false; show(); };
    };
    const flip = () => { back = !back; show(); };
    card.onclick = flip;
    show();
  }

  // ---------- Jeux ----------
  function startChapter(id) {
    const c = chapters.get(id);
    if (!c) return viewHome();
    play({ title: c.title, questions: shuffle(c.quiz), chapterId: id });
  }
  function startDaily() {
    play({ title: 'Mission du jour', questions: shuffle(myPool()).slice(0, 10) });
  }
  function startRedo() {
    const qs = S.wrong.map(findQuestion).filter(Boolean);
    if (!qs.length) return viewHome();
    play({ title: 'Mes erreurs', questions: shuffle(qs).slice(0, 10) });
  }
  function startSprint() {
    const pool = myPool().filter(q => q.type === 'qcm' || q.type === 'vf');
    if (!pool.length) return viewHome();
    screen('⚡ Sprint 60 secondes', `<div class="center"><div class="mascot">${ART.owl()}</div><p>Un maximum de bonnes réponses en 60 secondes, tes matières de ${LEVELS[S.level]} mélangées.</p></div>`);
    dock('<button class="btn">C’est parti\u00a0!</button>').querySelector('button').onclick = () => play({ title: 'Sprint', questions: shuffle(pool), sprint: true });
  }

  function markAnswer(q, good) {
    S.wrong = S.wrong.filter(x => x !== q.id);
    if (!good) S.wrong.unshift(q.id);
    S.wrong = S.wrong.slice(0, 60);
    save();
  }

  // Dessins réservés aux fiches : sur une question, ils pourraient contredire ou souffler la réponse
  const DECOR_ONLY = new Set(['graph', 'molecule']);

  function play(game) {
    let index = 0, score = 0, combo = 0, gained = 0, left = 60;
    const total = game.questions.length;

    function next() {
      if (index >= total) return finish();
      const q = game.questions[index];
      document.querySelectorAll('.dock').forEach(d => d.remove());
      screen(game.title, `
        <div class="qhead"><div class="bar"><i style="width:${game.sprint ? left / 0.6 : index / total * 100}%"></i></div><b id="info">${game.sprint ? `⏱️ ${left} s · ${score}` : `${index + 1}/${total}`}</b></div>
        ${game.chapterId ? '' : `<p class="note">${SUBJECTS[q.chapter.subject][1]} ${esc(q.chapter.title)}</p>`}
        ${q.art && !DECOR_ONLY.has(q.art) ? art(q.art) : `<div class="qemoji" aria-hidden="true">${esc(q.emoji || q.chapter.emoji)}</div>`}
        <div class="question">${q.type === 'vf' ? 'Vrai ou faux\u00a0?\n' : ''}${esc(typo(q.q))}</div>
        <div id="zone"></div>`);
      window.scrollTo(0, 0);
      TYPES[q.type](q, app.querySelector('#zone'), good => answer(q, good));
    }

    function answer(q, good) {
      markAnswer(q, good);
      if (good) {
        score++; combo++;
        const pts = 10 + Math.min(combo - 1, 5) * 2;
        gained += pts; S.xp += pts; save();
      } else combo = 0;
      sfx(good ? 'good' : 'bad', combo);
      const cheers = ['Ace ! 🎾', 'Coup gagnant ! 💪', 'Pleine ligne ! ⭐', 'Chouette ! 🦉', 'Smash imparable ! 😎'];
      const head = good ? (combo >= 3 ? `Série de ${combo} ! 🔥` : cheers[Math.floor(Math.random() * cheers.length)]) : 'Faute ! Mais tu apprends ! 🤓';
      if (game.sprint) {
        toast(good ? head : 'Réponse : ' + solution(q));
        index++;
        setTimeout(() => { if (location.hash === '#/sprint' && left > 0) next(); }, good ? 350 : 1400);
        return;
      }
      const d = dock(`<div class="why"><b>${head}</b>${good ? '' : `<br>Réponse\u00a0: <b>${esc(solution(q)).replace(/\n/g, '<br>')}</b>`}<br>${esc(typo(q.why || ''))}</div><button class="btn">Continuer</button>`, good ? 'good' : 'bad');
      d.querySelector('button').onclick = () => { index++; next(); };
      app.style.paddingBottom = d.offsetHeight + 20 + 'px';
      app.querySelector('#zone').scrollIntoView({ block: 'nearest' });
    }

    function finish() {
      clearInterval(timer);
      document.querySelectorAll('.dock').forEach(d => d.remove());
      S.games++;
      const today = dayKey(new Date());
      if (!S.days.includes(today)) S.days = S.days.concat(today).slice(-60);
      const ratio = total ? score / total : 0;
      const n = ratio >= 0.95 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
      if (game.chapterId) S.stars[game.chapterId] = Math.max(S.stars[game.chapterId] || 0, n);
      const record = game.sprint && score > S.best;
      if (record) S.best = score;
      save();
      const good = game.sprint ? score >= 5 : n >= 2;
      sfx(good ? 'win' : 'end');
      const msg = typo(game.sprint ? (record ? 'Nouveau record ! 🚀' : 'Temps écoulé !') : ['On refait un échauffement ? Tu vas y arriver.', 'De beaux échanges ! La fiche va t’aider.', 'Jeu, set et match ! Bien joué !', 'Grand Chelem ! Pio est bluffé.'][n]);
      screen(game.title, `<div class="center">
        <div class="mascot">${ART.owl(good ? 'happy' : n ? '' : 'sad')}</div>
        ${game.sprint ? '' : `<div class="big">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</div>`}
        <h1>${msg}</h1><p><b>${score}</b> bonne(s) réponse(s)${game.sprint ? '' : ' sur ' + total} · <b>+${gained} XP</b></p></div>`);
      const d = dock('<div class="pair"><button class="btn alt">Accueil</button><button class="btn">Rejouer</button></div>');
      const [home, again] = d.querySelectorAll('button');
      // replace : le bouton retour d'Android ne relance pas le jeu terminé
      home.onclick = () => location.replace('#');
      again.onclick = () => render();
      app.style.paddingBottom = '';
      if (good) confetti();
      checkBadges();
    }

    app.style.paddingBottom = '';
    if (game.sprint) {
      timer = setInterval(() => {
        left--;
        const info = app.querySelector('#info');
        if (info) { info.textContent = `⏱️ ${left} s · ${score}`; app.querySelector('.qhead i').style.width = left / 0.6 + '%'; }
        if (left <= 0) finish();
      }, 1000);
    }
    next();
  }

  // ---------- Types de questions ----------
  function buttons(zone, labels, onPick) {
    labels.forEach(label => {
      const b = el(`<button class="choice">${esc(label)}</button>`);
      b.onclick = () => onPick(label, b);
      zone.appendChild(b);
    });
  }
  function single(zone, options, correct, done) {
    let locked = false;
    buttons(zone, options, (label, b) => {
      if (locked) return;
      locked = true;
      const good = label === correct;
      b.classList.add(good ? 'good' : 'bad');
      if (!good) zone.querySelectorAll('.choice').forEach(x => { if (x.textContent === correct) x.classList.add('good'); });
      done(good);
    });
  }

  // Comparaison tolérante aux variantes de clavier : apostrophes, signe moins, indices, exposants, espaces des nombres
  const clean = s => s.toLowerCase().normalize('NFC')
    .replace(/[’‘]/g, "'").replace(/[−–]/g, '-')
    .replace(/[₀-₉]/g, c => c.charCodeAt(0) - 0x2080).replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/(\d)\s+(?=\d{3}(\D|$))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+%/g, '%')
    .replace(/\s+/g, ' ').trim().replace(/[.!?;]+$/, '').trim();
  const bare = s => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const TYPES = {
    qcm: (q, zone, done) => single(zone, shuffle(q.a), q.a[0], done),
    vf: (q, zone, done) => single(zone, ['Vrai', 'Faux'], q.ok ? 'Vrai' : 'Faux', done),

    input(q, zone, done) {
      const form = el(`<form><input class="field" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse" aria-label="Ta réponse"><div class="letters"></div><button class="btn">Valider</button></form>`);
      const field = form.querySelector('input');
      // Pavé numérique quand la réponse attendue est un nombre positif
      if (/^\d+([.,]\d+)?$/.test(q.ok[0])) field.inputMode = 'decimal';
      // Caractères spéciaux à portée de pouce pour les langues
      const extra = { allemand: 'äöüß', espagnol: 'áéíóúñ¿', francais: 'éèêàçùœ' }[q.chapter.subject] || '';
      [...extra].forEach(ch => {
        const b = el(`<button type="button">${ch}</button>`);
        b.onclick = () => { field.setRangeText(ch, field.selectionStart, field.selectionEnd, 'end'); field.focus(); };
        form.querySelector('.letters').appendChild(b);
      });
      let locked = false, warned = false;
      form.onsubmit = e => {
        e.preventDefault();
        if (locked || !field.value.trim()) return;
        const typed = clean(field.value);
        const good = q.ok.some(a => clean(a) === typed);
        // Seconde chance pour un accent oublié, sauf si la question porte justement sur le choix (ou / où)
        const accentOnly = !good && q.ok.some(a => bare(a) === bare(field.value)) && !clean(q.q).includes(`« ${typed} »`);
        if (accentOnly && !warned) { warned = true; return toast('Presque\u00a0! Vérifie les accents ✍️'); }
        locked = true;
        field.readOnly = true;
        field.blur();
        form.querySelector('.btn').remove();
        done(good);
      };
      zone.appendChild(form);
    },

    match(q, zone, done) {
      zone.innerHTML = '<p class="note">Touche un élément à gauche puis son partenaire à droite.</p><div class="cols"><div></div><div></div></div>';
      const [L, R] = zone.querySelectorAll('.cols > div');
      let picked = null, found = 0, errors = 0;
      buttons(L, shuffle(q.pairs.map(p => p[0])), (label, b) => {
        if (b.classList.contains('done')) return;
        L.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
        b.classList.add('sel');
        picked = { label, b };
      });
      buttons(R, shuffle(q.pairs.map(p => p[1])), (label, b) => {
        if (!picked || b.classList.contains('done')) return;
        if (q.pairs.some(p => p[0] === picked.label && p[1] === label)) {
          [picked.b, b].forEach(x => { x.classList.remove('sel', 'bad'); x.classList.add('good', 'done'); });
          picked = null;
          if (++found === q.pairs.length) done(errors <= 1);
          else sfx('tap', found * 2);
        } else {
          errors++;
          b.classList.add('bad');
          setTimeout(() => b.classList.remove('bad'), 450);
        }
      });
    },

    order(q, zone, done) {
      let mixed = shuffle(q.items);
      if (mixed.join('|') === q.items.join('|')) mixed.reverse();
      zone.innerHTML = '<p class="note">Touche les éléments dans le bon ordre.</p><div class="slot"></div><div class="pool"></div><button class="btn" disabled>Valider</button>';
      const slot = zone.querySelector('.slot'), pool = zone.querySelector('.pool'), ok = zone.querySelector('.btn');
      let locked = false;
      buttons(pool, mixed, (label, b) => {
        if (locked) return;
        (b.parentNode === pool ? slot : pool).appendChild(b);
        sfx('tap', slot.children.length * 2);
        ok.disabled = pool.children.length > 0;
      });
      ok.onclick = () => {
        locked = true;
        ok.remove();
        const got = [...slot.children];
        got.forEach((b, i) => b.classList.add(b.textContent === q.items[i] ? 'good' : 'bad'));
        done(got.every((b, i) => b.textContent === q.items[i]));
      };
    }
  };

  // ---------- Trophées, recherche, réglages ----------
  function viewTrophies() {
    screen('🏆 Mes trophées', BADGES.map(([id, em, name, desc]) => `<div class="row badge ${S.badges.includes(id) ? 'won' : ''}"><span class="em">${em}</span><span class="grow"><b>${name}</b><small>${desc}</small></span></div>`).join(''));
  }

  function viewSearch() {
    screen('🔎 Chercher une fiche', '<input class="field" type="search" placeholder="Pythagore, datif, Révolution…" aria-label="Chercher"><div id="found"></div>');
    const field = app.querySelector('input'), out = app.querySelector('#found');
    field.oninput = () => {
      const k = bare(field.value);
      const hits = k.length < 2 ? [] : [...chapters.values()].filter(c => bare([c.title, c.theme, ...c.sheet.keys].join(' ')).includes(k)).slice(0, 30);
      out.innerHTML = hits.map(c => chapterRow(c, `${LEVELS[c.level]} · ${SUBJECTS[c.subject][0]} · `)).join('') || (k.length < 2 ? '' : '<p class="note center">Rien trouvé.</p>');
    };
    field.focus();
  }

  function viewSettings() {
    const count = [...chapters.values()].reduce((t, c) => t + c.quiz.length, 0);
    screen('⚙️ Réglages', `
      <div class="card"><h3>Ton prénom</h3><input class="field" id="name" maxlength="20" value="${esc(S.name)}"></div>
      <div class="card"><h3>Mes matières</h3><p class="note">Touche une matière pour la masquer ou la remettre. La mission du jour et le sprint suivent ce choix.</p>
        <div class="toggles">${Object.entries(SUBJECTS).map(([k, [name, em]]) => `<button data-subject="${k}" aria-pressed="${!S.hidden.includes(k)}">${em} ${name}</button>`).join('')}</div></div>
      <div class="card"><h3>Sons</h3><p class="note">Touche un style : tu entends une bonne puis une mauvaise réponse.</p>
        <div class="toggles">${Object.entries(SFX.names).map(([k, name]) => `<button data-sound="${k}" aria-pressed="${k === S.sound}">${name}</button>`).join('')}</div></div>
      <div class="card"><h3>Progression</h3><p class="note">Elle reste sur ce téléphone uniquement. Rien n’est envoyé.</p><button class="btn alt" id="reset">🗑️ Tout remettre à zéro</button></div>
      <p class="note center">${chapters.size} fiches · ${count} exercices<br>Contenu à vérifier avec le cours du professeur, qui reste la référence.</p>`);
    app.querySelector('#name').oninput = e => { S.name = e.target.value.trim(); save(); };
    app.querySelectorAll('[data-subject]').forEach(b => b.onclick = () => {
      const k = b.dataset.subject, shown = S.hidden.includes(k);
      S.hidden = shown ? S.hidden.filter(x => x !== k) : S.hidden.concat(k);
      b.setAttribute('aria-pressed', String(shown));
      save();
    });
    app.querySelectorAll('[data-sound]').forEach(b => b.onclick = () => {
      S.sound = b.dataset.sound;
      save();
      app.querySelectorAll('[data-sound]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      sfx('good', 1);
      setTimeout(() => sfx('bad'), 700);
    });
    app.querySelector('#reset').onclick = () => {
      if (!confirm('Effacer toute la progression ?')) return;
      S = fresh(); save(); go('#');
    };
  }

  render();
})();
