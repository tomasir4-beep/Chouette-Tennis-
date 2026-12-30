// Illustrations SVG originales, appelées par leur clé (champ "art" du contenu)
(function () {
  const INK = '#2b2350', A = '#7c5cff', B = '#ff6b9a', C = '#22c3a6', D = '#ffb627', E = '#4ea8ff', W = '#fff';

  const wrap = (bg, body) =>
    `<svg viewBox="0 0 200 120" role="img" aria-hidden="true"><rect width="200" height="120" rx="16" fill="${bg}"/>${body}</svg>`;
  const txt = (x, y, s, size = 14, fill = INK) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-weight="700" font-family="system-ui,sans-serif">${s}</text>`;
  const em = (e, x, y, size = 34) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${e}</text>`;
  const line = (x1, y1, x2, y2, c = INK, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circ = (cx, cy, r, fill, stroke = 'none', w = 3) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const rect = (x, y, w, h, fill, rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const path = (d, fill = 'none', stroke = INK, w = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

  // Scène composée : émojis posés sur un fond et un sol
  const scene = (bg, ground, items) =>
    wrap(bg, `<ellipse cx="100" cy="118" rx="130" ry="28" fill="${ground}"/>` + items.map(i => em(...i)).join(''));

  const ART = {
    triangle: wrap('#efeaff', path('M45 95 L155 95 L45 25 Z', '#cfc2ff') + path('M45 82 h13 v13') + txt(100, 112, 'côté a') + txt(28, 66, 'b') + txt(112, 52, 'hypoténuse', 13, A)),
    thales: wrap('#e5fbf6', path('M100 15 L40 105 L170 105 Z', 'none') + line(68, 63, 128, 63, C, 4) + txt(100, 12, 'A', 12) + txt(58, 62, 'M', 12) + txt(138, 62, 'N', 12) + txt(30, 110, 'B', 12) + txt(180, 110, 'C', 12)),
    trigo: wrap('#fff4dc', path('M35 95 L165 95 L165 30 Z', '#ffe2a3') + path('M152 95 v-13 h13') +path('M65 95 A30 30 0 0 0 62 82', 'none', B) + txt(78, 90, 'α', 16, B) + txt(100, 112, 'adjacent', 12) + txt(183, 66, 'opp.', 12) + txt(85, 55, 'hypo.', 12)),
    circle: wrap('#e8f3ff', circ(100, 60, 45, '#cbe4ff', E) + line(100, 60, 145, 60, B) + circ(100, 60, 3, INK) + txt(122, 54, 'rayon', 11)),
    graph: wrap('#efeaff', line(25, 100, 180, 100) + line(30, 108, 30, 12) + path('M32 92 L60 70 L90 78 L120 45 L150 52 L175 20', 'none', A, 4) + circ(120, 45, 5, B) + txt(186, 114, 'x', 12) + txt(18, 18, 'y', 12)),
    // Sans nombre : le dessin accompagne des questions très différentes
    fractions: wrap('#ffeef4', circ(55, 60, 40, D, INK) + path('M55 60 L55 20 A40 40 0 0 1 95 60 Z', B) + line(15, 60, 95, 60) + line(55, 20, 55, 100) +
      [0, 1, 2, 3, 4, 5].map(i => `<rect x="${118 + (i % 2) * 30}" y="${20 + Math.floor(i / 2) * 28}" width="28" height="26" rx="4" fill="${i < 2 ? '#8a5a3b' : '#e3bd9a'}"/>`).join('')),
    dice: scene('#e5fbf6', '#c9f2e8', [['🎲', 65, 80, 52], ['🎲', 135, 65, 40], ['🍀', 165, 100, 24]]),
    stats: wrap('#e8f3ff', rect(35, 70, 22, 35, A) + rect(68, 45, 22, 60, B) + rect(101, 58, 22, 47, C) + rect(134, 22, 22, 83, D) + line(25, 105, 175, 105)),
    cube: wrap('#fff4dc', path('M55 45 L115 45 L115 100 L55 100 Z', '#ffd56b') + path('M55 45 L85 22 L145 22 L115 45 Z', '#ffe8ad') + path('M115 45 L145 22 L145 77 L115 100 Z', '#ffb627')),
    numbers: wrap('#efeaff', txt(45, 55, '7', 40, A) + txt(95, 95, 'x²', 34, B) + txt(140, 50, 'π', 40, C) + txt(175, 95, '√', 34, D) + txt(30, 100, '−3', 22) + txt(110, 30, '+', 26)),
    atom: wrap('#e8f3ff', `<g fill="none" stroke="${A}" stroke-width="2.5"><ellipse cx="100" cy="60" rx="68" ry="22"/><ellipse cx="100" cy="60" rx="68" ry="22" transform="rotate(60 100 60)"/><ellipse cx="100" cy="60" rx="68" ry="22" transform="rotate(120 100 60)"/></g>` + circ(100, 60, 12, B) + circ(168, 60, 6, D) + circ(66, 1 + 1, 0, D) + circ(66, 119, 6, C)),
    molecule: wrap('#e5fbf6', line(100, 50, 60, 85, INK, 5) + line(100, 50, 140, 85, INK, 5) + circ(100, 50, 28, '#ff5d6c') + circ(58, 87, 18, '#dfe6f5', INK) + circ(142, 87, 18, '#dfe6f5', INK) + txt(100, 56, 'O', 18, W) + txt(58, 93, 'H', 16) + txt(142, 93, 'H', 16)),
    circuit: wrap('#fff4dc', path('M40 30 H160 V95 H40 Z') + rect(82, 20, 36, 20, '#fff4dc') + line(92, 18, 92, 42) + line(106, 24, 106, 36, INK, 6) + circ(100, 95, 14, '#ffe066', INK) + line(90, 85, 110, 105, INK, 2) + line(110, 85, 90, 105, INK, 2) + txt(84, 14, '+', 14, B)),
    wave: wrap('#efeaff', path('M15 60 Q35 10 55 60 T95 60 T135 60 T175 60', 'none', A, 5) + em('🔊', 30, 108, 24) + em('👂', 170, 108, 24)),
    solar: wrap('#1d1a45', circ(30, 60, 24, D) + `<g fill="none" stroke="#6d68b0" stroke-width="1.5"><ellipse cx="30" cy="60" rx="55" ry="30"/><ellipse cx="30" cy="60" rx="100" ry="48"/><ellipse cx="30" cy="60" rx="145" ry="58"/></g>` + circ(85, 60, 7, B) + circ(130, 60, 10, E) + circ(175, 55, 13, C) + txt(150, 20, '✦', 14, W) + txt(75, 20, '✦', 10, W)),
    forces: wrap('#ffeef4', rect(75, 45, 50, 40, A, 6) + line(20, 100, 180, 100) + line(125, 65, 172, 65, B, 5) + path('M172 65 l-12 -8 v16 Z', B, B) + line(75, 65, 30, 65, C, 5) + path('M30 65 l12 -8 v16 Z', C, C) + txt(155, 52, 'F₁', 14, B) + txt(48, 52, 'F₂', 14, C)),
    flask: wrap('#e5fbf6', path('M85 15 H115 M90 15 V50 L60 100 Q58 108 68 108 H132 Q142 108 140 100 L110 50 V15') + path('M72 82 H128 L138 101 Q138 105 132 105 H68 Q62 105 63 101 Z', C, 'none') + circ(95, 72, 5, B) + circ(108, 60, 3, D) + circ(101, 40, 4, A)),
    cell: wrap('#ffeef4', `<ellipse cx="100" cy="60" rx="80" ry="48" fill="#ffd3e2" stroke="${B}" stroke-width="5"/>` + circ(90, 60, 22, A) + circ(95, 55, 7, '#4b32b8') + `<ellipse cx="145" cy="48" rx="14" ry="7" fill="${D}"/><ellipse cx="135" cy="82" rx="14" ry="7" fill="${D}"/><ellipse cx="48" cy="78" rx="12" ry="6" fill="${C}"/>`),
    dna: wrap('#e8f3ff', Array.from({ length: 9 }, (_, i) => { const x = 25 + i * 19, y = Math.sin(i * 0.8) * 36; return line(x, 60 - y, x, 60 + y, '#9bb8e8', 3) + circ(x, 60 - y, 6, A) + circ(x, 60 + y, 6, B); }).join('')),
    body: scene('#ffeef4', '#ffd9e6', [['🫀', 55, 75, 48], ['🫁', 112, 80, 48], ['🧠', 165, 65, 40]]),
    earth: wrap('#1d1a45', circ(100, 60, 50, '#c65b2b') + path('M100 60 L100 10 A50 50 0 0 1 150 60 Z', '#e8862f', 'none') + circ(100, 60, 30, D) + circ(100, 60, 14, '#fff2a8') + circ(100, 60, 50, 'none', E, 6) + txt(30, 25, '✦', 12, W) + txt(172, 100, '✦', 16, W)),
    volcano: scene('#fff1e3', '#c9e8b0', [['🌋', 100, 90, 70], ['⚠️', 40, 55, 26], ['🔥', 165, 90, 24]]),
    ecosystem: scene('#dff5ff', '#bfe6a8', [['🌳', 45, 88, 56], ['🦊', 105, 100, 32], ['🐝', 140, 45, 24], ['🌼', 165, 102, 26], ['☀️', 175, 32, 26]]),
    virus: scene('#efeaff', '#ddd3ff', [['🦠', 55, 75, 48], ['🛡️', 112, 85, 50], ['💉', 165, 70, 36]]),
    robot: scene('#e8f3ff', '#cfe0f5', [['🤖', 100, 88, 62], ['⚙️', 40, 55, 30], ['🔋', 165, 92, 30]]),
    network: wrap('#e5fbf6', [[40, 30], [165, 28], [35, 95], [170, 92], [100, 15]].map(p => line(100, 62, p[0], p[1], C, 3)).join('') + circ(100, 62, 20, W, C) + em('🌐', 100, 71, 24) + em('💻', 40, 40, 26) + em('📱', 165, 38, 26) + em('🖥️', 35, 105, 26) + em('🛰️', 170, 102, 26)),
    phone: scene('#ffeef4', '#ffd9e6', [['📱', 100, 90, 66], ['💬', 45, 52, 32], ['📍', 160, 65, 30]]),
    gears: scene('#fff4dc', '#ffe2a3', [['⚙️', 70, 80, 60], ['⚙️', 130, 55, 40], ['🔧', 162, 98, 30]]),
    book: scene('#efeaff', '#ddd3ff', [['📖', 100, 90, 62], ['✨', 45, 50, 28], ['🔖', 162, 75, 28]]),
    quill: scene('#fff4dc', '#ffe2a3', [['🪶', 85, 75, 56], ['📜', 135, 90, 50], ['🖋️', 40, 95, 28]]),
    theatre: wrap('#8d1f45', path('M0 0 Q40 40 20 120 L0 120 Z', '#c2345f', 'none') + path('M200 0 Q160 40 180 120 L200 120 Z', '#c2345f', 'none') + rect(25, 100, 150, 14, '#e0a96d') + em('🎭', 100, 85, 58)),
    newspaper: scene('#e8f3ff', '#cfe0f5', [['📰', 100, 88, 62], ['🔎', 160, 70, 32], ['📻', 40, 92, 32]]),
    temple: wrap('#e8f3ff', path('M45 40 L100 12 L155 40 Z', '#f5e6c8') + rect(48, 42, 104, 8, '#e8d3a5') + [56, 78, 108, 130].map(x => rect(x, 52, 14, 46, '#f5e6c8')).join('') + rect(42, 98, 116, 8, '#e8d3a5') + rect(34, 106, 132, 8, '#d9bf8c') + em('🌿', 22, 105, 22)),
    amphora: scene('#fff1e3', '#f1cfa3', [['🏺', 100, 90, 66], ['🏛️', 45, 85, 36], ['🍇', 160, 92, 32]]),
    timeline: wrap('#efeaff', line(15, 70, 185, 70, A, 6) + [40, 80, 125, 165].map((x, i) => circ(x, 70, 9, [B, C, D, E][i], W) + line(x, 58, x, 38, INK, 2)).join('') + em('📜', 40, 36, 24) + em('👑', 80, 36, 24) + em('⚔️', 125, 36, 24) + em('🚀', 165, 36, 24)),
    castle: scene('#dff5ff', '#bfe6a8', [['🏰', 100, 92, 66], ['👑', 45, 52, 28], ['🐎', 162, 100, 32]]),
    revolution: wrap('#ffeef4', rect(45, 18, 37, 60, '#2451b7', 0) + rect(82, 18, 37, 60, W, 0) + rect(119, 18, 37, 60, '#e63946', 0) + line(43, 14, 43, 112, '#6b4a2b', 5) + em('✊', 100, 112, 32) + em('📜', 160, 108, 28)),
    factory: scene('#e9ecf5', '#c9cfdf', [['🏭', 90, 90, 64], ['🚂', 155, 100, 34], ['💨', 135, 40, 28]]),
    war: scene('#e9ecf5', '#c8bda3', [['🪖', 70, 92, 50], ['🕯️', 130, 90, 40], ['🌺', 165, 102, 28]]),
    dove: scene('#dff5ff', '#cdeaf8', [['🕊️', 100, 75, 60], ['🌿', 140, 92, 30], ['🤝', 45, 98, 34]]),
    globe: scene('#e5fbf6', '#c9f2e8', [['🌍', 100, 85, 64], ['✈️', 45, 45, 30], ['🚢', 162, 98, 30]]),
    city: scene('#dff0ff', '#c9cfdf', [['🏙️', 100, 90, 62], ['🚇', 40, 100, 30], ['🌳', 165, 100, 34]]),
    ocean: wrap('#dff5ff', path('M0 70 Q25 55 50 70 T100 70 T150 70 T200 70 V120 H0 Z', '#4ea8ff', 'none') + path('M0 90 Q25 78 50 90 T100 90 T150 90 T200 90 V120 H0 Z', '#2f7fd8', 'none') + em('⛵', 70, 72, 40) + em('🐬', 150, 100, 30) + em('☀️', 165, 35, 26)),
    ballot: scene('#e8f3ff', '#cfe0f5', [['🗳️', 100, 88, 62], ['✅', 45, 55, 28], ['🏛️', 162, 90, 36]]),
    scales: scene('#fff4dc', '#ffe2a3', [['⚖️', 100, 88, 66], ['📘', 42, 95, 30], ['🤝', 162, 95, 32]]),
    money: scene('#e5fbf6', '#c9f2e8', [['💶', 65, 80, 46], ['🪙', 125, 92, 40], ['🐷', 160, 62, 36]]),
    market: scene('#ffeef4', '#ffd9e6', [['🏪', 75, 88, 56], ['🛒', 145, 98, 40], ['📈', 160, 48, 30]]),
    london: wrap('#dff0ff', rect(40, 25, 24, 85, '#c9a05a') + path('M40 25 L52 6 L64 25 Z', '#8a6a35') + circ(52, 42, 9, W, INK, 2) + line(52, 42, 52, 36, INK, 2) + line(52, 42, 56, 42, INK, 2) + em('🚌', 120, 105, 44) + em('☂️', 170, 55, 30) + em('☁️', 115, 40, 34)),
    berlin: wrap('#fff4dc', rect(38, 30, 124, 12, '#c9a05a') + [44, 68, 92, 116, 140].map(x => rect(x, 42, 12, 60, '#e3bd77')).join('') + rect(32, 102, 136, 10, '#c9a05a') + em('🏇', 100, 30, 24) + em('🥨', 180, 100, 26) + em('🚲', 18, 104, 26)),
    madrid: scene('#fff1e3', '#ffd7a0', [['💃', 70, 92, 52], ['🎸', 130, 95, 46], ['☀️', 168, 38, 32]]),
    music: scene('#efeaff', '#ddd3ff', [['🎼', 100, 80, 56], ['🎸', 45, 100, 36], ['🎧', 160, 100, 36], ['🎵', 160, 45, 24]]),
    palette: scene('#ffeef4', '#ffd9e6', [['🎨', 95, 88, 62], ['🖌️', 150, 80, 36], ['🖼️', 40, 70, 36]]),
    // Tennis : raquette et balle
    tennis: wrap('#e5fbf6', `<g transform="rotate(-35 80 62)">` +
      path('M68 76 L80 94 L92 76', 'none', B, 6) + line(80, 94, 80, 118, INK, 10) +
      `<ellipse cx="80" cy="46" rx="30" ry="36" fill="${W}" stroke="${B}" stroke-width="7"/>` +
      [-18, -9, 0, 9, 18].map(d => {
        const h = 36 * Math.sqrt(1 - (d / 30) ** 2) - 3, w = 30 * Math.sqrt(1 - (d / 36) ** 2) - 3;
        return line(80 + d, 46 - h, 80 + d, 46 + h, '#9bb8e8', 1.5) + line(80 - w, 46 + d, 80 + w, 46 + d, '#9bb8e8', 1.5);
      }).join('') + `</g>` +
      circ(152, 68, 22, '#d7f23c', '#7f9c10', 2) + path('M136 53 Q152 68 136 83', 'none', W) + path('M168 53 Q152 68 168 83', 'none', W)),
    // Court vu du dessus, à l'échelle, sans cotes (elles souffleraient les réponses)
    court: wrap('#2f7d5c', rect(20, 23, 160, 74, '#d9713c', 0) +
      `<g fill="none" stroke="${W}" stroke-width="2"><rect x="20" y="23" width="160" height="74"/><path d="M20 32 H180 M20 88 H180 M57 32 V88 M143 32 V88 M57 60 H143 M20 60 h5 M175 60 h5"/></g>` +
      line(100, 16, 100, 104, INK, 3) + circ(100, 16, 3, D) + circ(100, 104, 3, D) + circ(124, 47, 5, '#d7f23c', '#7f9c10', 1.5)),
    trophy: scene('#fff4dc', '#ffe2a3', [['🏆', 100, 88, 66], ['🎾', 45, 92, 34], ['⭐', 162, 55, 30]])
  };

  // Mascotte : Pio la chouette, avec trois humeurs
  ART.owl = function (mood) {
    const eyes = mood === 'happy'
      ? path('M28 42 q8 -10 16 0', 'none', INK, 4) + path('M56 42 q8 -10 16 0', 'none', INK, 4)
      : circ(36, 42, 6, INK) + circ(64, 42, 6, INK) + circ(38, 40, 2, W) + circ(66, 40, 2, W);
    const brow = mood === 'sad' ? line(26, 30, 42, 25, INK, 3) + line(74, 30, 58, 25, INK, 3) : '';
    return `<svg viewBox="0 0 100 100" role="img" aria-label="Pio la chouette">` +
      path('M16 30 L18 6 L36 18 Q50 13 64 18 L82 6 L84 30 Q94 62 78 82 Q65 96 50 96 Q35 96 22 82 Q6 62 16 30 Z', A, 'none') +
      `<ellipse cx="50" cy="72" rx="24" ry="21" fill="#d9ceff"/>` + circ(36, 42, 15, W) + circ(64, 42, 15, W) + eyes + brow +
      path('M44 54 L56 54 L50 64 Z', D, 'none') + path('M16 52 Q6 68 22 78', '#5a3fd6', 'none') + path('M84 52 Q94 68 78 78', '#5a3fd6', 'none') +
      line(38, 96, 38, 99, D, 5) + line(62, 96, 62, 99, D, 5) + `</svg>`;
  };

  window.ART = ART;
})();
