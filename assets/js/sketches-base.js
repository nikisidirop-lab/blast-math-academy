/* BLAST Math Academy — shared SVG sketch helpers.
   Every sketch is hand-built from simple, bold shapes so it reads clearly
   at any size and stays colourful. */
(function () {
  const INK = '#2b2350';
  const PAL = {
    red: '#ff6b6b', coral: '#ff8787', orange: '#ffa94d', yellow: '#ffd43b',
    lime: '#a9e34b', green: '#51cf66', teal: '#38d9a9', cyan: '#66d9e8',
    blue: '#4dabf7', indigo: '#748ffc', purple: '#9775fa', pink: '#f783ac',
    cream: '#fff3bf', sand: '#ffe8cc', brown: '#c98b5a', white: '#ffffff'
  };
  const st = (w) => `stroke="${INK}" stroke-width="${w || 4}" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (inner) =>
    `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;

  function star(cx, cy, r, fill) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.46 : r;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}" ${st(3)}/>`;
  }

  function heart(cx, cy, s, fill) {
    return `<path d="M${cx} ${cy + s * 0.75} C${cx - s * 1.5} ${cy - s * 0.15} ${cx - s * 0.6} ${cy - s * 1.2} ${cx} ${cy - s * 0.35} C${cx + s * 0.6} ${cy - s * 1.2} ${cx + s * 1.5} ${cy - s * 0.15} ${cx} ${cy + s * 0.75} Z" fill="${fill}" ${st(3)}/>`;
  }

  function cloud(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="#ffffff" ${st(3)}>
      <circle cx="-18" cy="4" r="13"/><circle cx="0" cy="-4" r="18"/><circle cx="20" cy="4" r="13"/>
      <rect x="-30" y="2" width="60" height="15" rx="7"/></g>`;
  }

  function sun(x, y, r) {
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      rays += `<line x1="${x + Math.cos(a) * (r + 5)}" y1="${y + Math.sin(a) * (r + 5)}" x2="${x + Math.cos(a) * (r + 13)}" y2="${y + Math.sin(a) * (r + 13)}" stroke="${PAL.orange}" stroke-width="5" stroke-linecap="round"/>`;
    }
    return `${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="${PAL.yellow}" ${st(3)}/>`;
  }

  function ladybug(x, y, spots, label) {
    const spotsXY = [[-13, -13], [2, -15], [15, -11], [-18, 0], [0, 0], [18, 0], [-13, 13], [2, 15], [15, 12]];
    let dots = '';
    for (let i = 0; i < spots; i++) {
      dots += `<circle cx="${x + spotsXY[i][0]}" cy="${y + spotsXY[i][1]}" r="4.4" fill="${INK}"/>`;
    }
    return `<g>
      <line x1="${x - 14}" y1="${y - 22}" x2="${x - 24}" y2="${y - 34}" ${st(3)}/>
      <line x1="${x + 14}" y1="${y - 22}" x2="${x + 24}" y2="${y - 34}" ${st(3)}/>
      <circle cx="${x - 24}" cy="${y - 35}" r="3" fill="${INK}"/><circle cx="${x + 24}" cy="${y - 35}" r="3" fill="${INK}"/>
      <ellipse cx="${x}" cy="${y}" rx="34" ry="27" fill="${PAL.red}" ${st(4)}/>
      <path d="M${x} ${y - 27} L${x} ${y + 27}" ${st(2.5)}/>
      <path d="M${x - 20} ${y - 19} Q${x} ${y - 34} ${x + 20} ${y - 19} Q${x} ${y - 24} ${x - 20} ${y - 19} Z" fill="${INK}"/>
      ${dots}
      <text x="${x}" y="${y + 52}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="${INK}">${label}</text>
    </g>`;
  }

  function balloon(x, y, color, scale) {
    const s = scale || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 20 Q-7 34 0 44 Q7 34 0 20" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="0" cy="0" rx="15" ry="18" fill="${color}" ${st(3)}/>
      <path d="M-5 17 L0 22 L5 17" fill="${color}" ${st(3)}/>
      <ellipse cx="-5" cy="-6" rx="3.4" ry="5" fill="#ffffff" opacity=".55" transform="rotate(-20 -5 -6)"/>
    </g>`;
  }

  function cookie(x, y, r) {
    const rr = r || 16;
    return `<g><circle cx="${x}" cy="${y}" r="${rr}" fill="#e0a96d" ${st(3)}/>
      <circle cx="${x - 5}" cy="${y - 4}" r="2.6" fill="#7a4a1f"/>
      <circle cx="${x + 5}" cy="${y + 1}" r="2.6" fill="#7a4a1f"/>
      <circle cx="${x - 1}" cy="${y + 7}" r="2.4" fill="#7a4a1f"/>
      <circle cx="${x + 7}" cy="${y - 7}" r="2" fill="#7a4a1f"/></g>`;
  }

  function coin(x, y, label, r) {
    const rr = r || 22;
    return `<g><circle cx="${x}" cy="${y}" r="${rr}" fill="${PAL.yellow}" ${st(3)}/>
      <circle cx="${x}" cy="${y}" r="${rr - 5}" fill="none" stroke="#e8a90c" stroke-width="2.5"/>
      <text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="${rr}" font-weight="700" fill="${INK}">${label}</text></g>`;
  }

  function apple(x, y, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M0 -12 C-16 -20 -22 0 -14 10 C-8 18 0 18 0 12 C0 18 8 18 14 10 C22 0 16 -20 0 -12 Z" fill="${PAL.red}" ${st(3)}/>
      <path d="M0 -14 Q2 -24 8 -26" fill="none" ${st(3)}/>
      <ellipse cx="7" cy="-25" rx="6" ry="3.5" fill="${PAL.green}" ${st(2.5)} transform="rotate(-20 7 -25)"/></g>`;
  }

  function orange(x, y, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <circle cx="0" cy="0" r="15" fill="${PAL.orange}" ${st(3)}/>
      <path d="M0 -14 Q2 -20 6 -21" fill="none" ${st(2.5)}/>
      <ellipse cx="7" cy="-19" rx="5" ry="3" fill="${PAL.green}" ${st(2)}/></g>`;
  }

  function cherry(x, y) {
    return `<g><path d="M${x} ${y} Q${x + 2} ${y - 16} ${x + 8} ${y - 24}" fill="none" ${st(2.5)}/>
      <path d="M${x + 14} ${y} Q${x + 10} ${y - 14} ${x + 8} ${y - 24}" fill="none" ${st(2.5)}/>
      <circle cx="${x}" cy="${y}" r="8" fill="${PAL.red}" ${st(3)}/>
      <circle cx="${x + 14}" cy="${y}" r="8" fill="${PAL.red}" ${st(3)}/></g>`;
  }

  function watermelon(x, y, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-34 6 A34 34 0 0 1 34 6 Z" fill="${PAL.green}" ${st(3)}/>
      <path d="M-27 6 A27 27 0 0 1 27 6 Z" fill="${PAL.pink}" ${st(2)}/>
      <circle cx="-10" cy="-2" r="2.6" fill="${INK}"/><circle cx="2" cy="-7" r="2.6" fill="${INK}"/><circle cx="13" cy="0" r="2.6" fill="${INK}"/></g>`;
  }

  function cat(x, y, s, color) {
    const k = s || 1;
    const c = color || PAL.orange;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M22 -20 Q40 -34 30 -46" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="0" cy="-20" rx="24" ry="16" fill="${c}" ${st(3)}/>
      <path d="M-16 -4 L-16 2 M-7 -4 L-7 2 M7 -4 L7 2 M16 -4 L16 2" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="-46" r="14" fill="${c}" ${st(3)}/>
      <path d="M-13 -55 L-15 -67 L-3 -59 Z" fill="${c}" ${st(3)}/>
      <path d="M13 -55 L15 -67 L3 -59 Z" fill="${c}" ${st(3)}/>
      <circle cx="-5" cy="-48" r="2.2" fill="${INK}"/><circle cx="5" cy="-48" r="2.2" fill="${INK}"/>
      <path d="M-3 -42 Q0 -39 3 -42" fill="none" ${st(2)}/>
      <path d="M-14 -44 L-24 -46 M-14 -40 L-24 -38" stroke="${INK}" stroke-width="1.6"/>
      <path d="M14 -44 L24 -46 M14 -40 L24 -38" stroke="${INK}" stroke-width="1.6"/>
    </g>`;
  }

  function duck(x, y, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-6 -6 L-6 0 M6 -6 L6 0" stroke="${PAL.orange}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="0" cy="-18" rx="19" ry="13" fill="${PAL.yellow}" ${st(3)}/>
      <circle cx="11" cy="-34" r="10" fill="${PAL.yellow}" ${st(3)}/>
      <path d="M20 -35 L30 -32 L20 -29 Z" fill="${PAL.orange}" ${st(2.5)}/>
      <circle cx="14" cy="-36" r="1.8" fill="${INK}"/>
      <path d="M-14 -20 Q-22 -24 -18 -30" fill="none" ${st(3)}/>
    </g>`;
  }

  function rabbit(x, y, s, color) {
    const k = s || 1;
    const c = color || '#fff9f0';
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <ellipse cx="0" cy="-18" rx="20" ry="16" fill="${c}" ${st(3)}/>
      <ellipse cx="-9" cy="-54" rx="6" ry="17" fill="${c}" ${st(3)} transform="rotate(-12 -9 -54)"/>
      <ellipse cx="7" cy="-56" rx="6" ry="17" fill="${c}" ${st(3)} transform="rotate(10 7 -56)"/>
      <circle cx="0" cy="-40" r="15" fill="${c}" ${st(3)}/>
      <circle cx="-5" cy="-42" r="2.2" fill="${INK}"/><circle cx="5" cy="-42" r="2.2" fill="${INK}"/>
      <path d="M-2 -36 Q0 -34 2 -36" fill="none" ${st(2)}/>
      <path d="M-14 -4 L-14 2 M14 -4 L14 2" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-20" cy="-16" r="8" fill="${PAL.pink}" opacity=".5"/>
    </g>`;
  }

  function kid(x, y, shirt, label, skin) {
    const sk = skin || '#ffd8a8';
    const lab = label
      ? `<text x="${x}" y="${y + 22}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">${label}</text>`
      : '';
    return `<g>
      <path d="M${x - 7} ${y - 26} L${x - 7} ${y - 4}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M${x + 7} ${y - 26} L${x + 7} ${y - 4}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="${x - 8}" cy="${y - 2}" rx="7" ry="4" fill="${PAL.blue}" ${st(2.5)}/>
      <ellipse cx="${x + 8}" cy="${y - 2}" rx="7" ry="4" fill="${PAL.blue}" ${st(2.5)}/>
      <path d="M${x - 15} ${y - 66} Q${x - 26} ${y - 50} ${x - 24} ${y - 38}" fill="none" stroke="${sk}" stroke-width="7" stroke-linecap="round"/>
      <path d="M${x + 15} ${y - 66} Q${x + 26} ${y - 50} ${x + 24} ${y - 38}" fill="none" stroke="${sk}" stroke-width="7" stroke-linecap="round"/>
      <rect x="${x - 17}" y="${y - 70}" width="34" height="46" rx="14" fill="${shirt}" ${st(3)}/>
      <circle cx="${x}" cy="${y - 86}" r="17" fill="${sk}" ${st(3)}/>
      <path d="M${x - 17} ${y - 90} Q${x - 16} ${y - 106} ${x} ${y - 105} Q${x + 16} ${y - 106} ${x + 17} ${y - 90} Q${x + 8} ${y - 97} ${x} ${y - 94} Q${x - 8} ${y - 97} ${x - 17} ${y - 90} Z" fill="#5c3d2e" ${st(2.5)}/>
      <circle cx="${x - 6}" cy="${y - 87}" r="2.2" fill="${INK}"/><circle cx="${x + 6}" cy="${y - 87}" r="2.2" fill="${INK}"/>
      <path d="M${x - 4} ${y - 80} Q${x} ${y - 76} ${x + 4} ${y - 80}" fill="none" ${st(2)}/>
      <circle cx="${x - 12}" cy="${y - 82}" r="3" fill="${PAL.pink}" opacity=".55"/>
      <circle cx="${x + 12}" cy="${y - 82}" r="3" fill="${PAL.pink}" opacity=".55"/>
      ${lab}
    </g>`;
  }

  function clockFace(cx, cy, r, h, m, opts) {
    const o = opts || {};
    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const r1 = i % 3 === 0 ? r - 13 : r - 8;
      ticks += `<line x1="${cx + Math.sin(a) * r1}" y1="${cy - Math.cos(a) * r1}" x2="${cx + Math.sin(a) * (r - 4)}" y2="${cy - Math.cos(a) * (r - 4)}" stroke="${INK}" stroke-width="${i % 3 === 0 ? 3.5 : 2}" stroke-linecap="round"/>`;
    }
    let hands = '';
    if (typeof h === 'number') {
      const ha = ((h % 12) + m / 60) * Math.PI / 6;
      const ma = (m * Math.PI) / 30;
      hands = `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ha) * r * 0.5}" y2="${cy - Math.cos(ha) * r * 0.5}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ma) * r * 0.74}" y2="${cy - Math.cos(ma) * r * 0.74}" stroke="${PAL.red}" stroke-width="4.5" stroke-linecap="round"/>`;
    }
    const q = o.question
      ? `<text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="${r}" font-weight="700" fill="${INK}">?</text>`
      : '';
    const lbl = o.label
      ? `<text x="${cx}" y="${cy + r + 30}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">${o.label}</text>`
      : '';
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="${o.rim || PAL.purple}" ${st(3)}/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffdf5" ${st(3)}/>
      ${ticks}${hands}${q}
      <circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>${lbl}</g>`;
  }

  function badge(x, y, text, fill, size) {
    const s = size || 20;
    return `<g><circle cx="${x}" cy="${y}" r="${s + 8}" fill="${fill || PAL.yellow}" ${st(3)}/>
      <text x="${x}" y="${y + s * 0.36}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="${s}" font-weight="700" fill="${INK}">${text}</text></g>`;
  }

  function pill(x, y, text, fill, w) {
    const width = w || Math.max(46, text.length * 10 + 22);
    return `<g><rect x="${x - width / 2}" y="${y - 16}" width="${width}" height="32" rx="16" fill="${fill || PAL.cream}" ${st(3)}/>
      <text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">${text}</text></g>`;
  }

  function arrow(x1, y1, x2, y2, color, w) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 9;
    const p1 = `${x2 - Math.cos(ang - 0.5) * len},${y2 - Math.sin(ang - 0.5) * len}`;
    const p2 = `${x2 - Math.cos(ang + 0.5) * len},${y2 - Math.sin(ang + 0.5) * len}`;
    return `<g><line x1="${x1}" y1="${y1}" x2="${x2 - Math.cos(ang) * 6}" y2="${y2 - Math.sin(ang) * 6}" stroke="${color || INK}" stroke-width="${w || 4}" stroke-linecap="round"/>
      <polygon points="${x2},${y2} ${p1} ${p2}" fill="${color || INK}"/></g>`;
  }

  function isoCube(cx, topY, w, h, body, cols) {
    const c = cols || { top: PAL.yellow, left: PAL.orange, right: '#e8850c' };
    return `<g>
      <path d="M${cx} ${topY} L${cx + w} ${topY + h} L${cx} ${topY + 2 * h} L${cx - w} ${topY + h} Z" fill="${c.top}" ${st(3)}/>
      <path d="M${cx - w} ${topY + h} L${cx} ${topY + 2 * h} L${cx} ${topY + 2 * h + body} L${cx - w} ${topY + h + body} Z" fill="${c.left}" ${st(3)}/>
      <path d="M${cx + w} ${topY + h} L${cx} ${topY + 2 * h} L${cx} ${topY + 2 * h + body} L${cx + w} ${topY + h + body} Z" fill="${c.right}" ${st(3)}/>
    </g>`;
  }

  function scale(cx, cy, leftFn, rightFn) {
    return `<g>
      <rect x="${cx - 6}" y="${cy}" width="12" height="70" rx="5" fill="${PAL.brown}" ${st(3)}/>
      <rect x="${cx - 58}" y="${cy + 66}" width="116" height="12" rx="6" fill="${PAL.brown}" ${st(3)}/>
      <path d="M${cx - 92} ${cy - 6} L${cx + 92} ${cy - 6}" ${st(4)}/>
      <circle cx="${cx}" cy="${cy - 6}" r="7" fill="${PAL.yellow}" ${st(3)}/>
      <path d="M${cx - 92} ${cy - 6} L${cx - 112} ${cy + 26} M${cx - 92} ${cy - 6} L${cx - 72} ${cy + 26}" ${st(2.5)}/>
      <path d="M${cx + 92} ${cy - 6} L${cx + 112} ${cy + 26} M${cx + 92} ${cy - 6} L${cx + 72} ${cy + 26}" ${st(2.5)}/>
      <path d="M${cx - 116} ${cy + 26} L${cx - 68} ${cy + 26} Q${cx - 92} ${cy + 44} ${cx - 116} ${cy + 26} Z" fill="${PAL.cyan}" ${st(3)}/>
      <path d="M${cx + 68} ${cy + 26} L${cx + 116} ${cy + 26} Q${cx + 92} ${cy + 44} ${cx + 68} ${cy + 26} Z" fill="${PAL.cyan}" ${st(3)}/>
      <g transform="translate(${cx - 92} ${cy + 6})">${leftFn}</g>
      <g transform="translate(${cx + 92} ${cy + 6})">${rightFn}</g>
    </g>`;
  }

  window.SKETCH_BASE = { INK, PAL, st, svg, star, heart, cloud, sun, ladybug, balloon, cookie, coin, apple, orange, cherry, watermelon, cat, duck, rabbit, kid, clockFace, badge, pill, arrow, isoCube, scale };
})();
