/* Grades 3 & 4 — sketches for the 5-point mission. */
(function () {
  const B = window.SKETCH_BASE;
  const { INK, PAL, st, svg, star, sun, cat, kid, coin, clockFace, badge, pill, arrow } = B;

  const F = 'Fredoka, Nunito, sans-serif';
  const txt = (x, y, s, size, fill, anchor) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" font-family="${F}" font-size="${size}" font-weight="700" fill="${fill || INK}">${s}</text>`;

  function miniScale(cx, cy) {
    const coinAt = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${PAL.yellow}" ${st(2.2)}/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-family="${F}" font-size="8" font-weight="700" fill="${INK}">$</text>`;
    return `<g>
      <path d="M${cx - 66} ${cy - 4} L${cx + 66} ${cy - 4}" ${st(4)}/>
      <rect x="${cx - 5}" y="${cy}" width="10" height="46" rx="4" fill="${PAL.brown}" ${st(3)}/>
      <rect x="${cx - 42}" y="${cy + 42}" width="84" height="9" rx="4" fill="${PAL.brown}" ${st(3)}/>
      <circle cx="${cx}" cy="${cy - 4}" r="6" fill="${PAL.orange}" ${st(3)}/>
      <path d="M${cx - 66} ${cy - 4} L${cx - 84} ${cy + 16} M${cx - 66} ${cy - 4} L${cx - 48} ${cy + 16}" ${st(2.5)}/>
      <path d="M${cx + 66} ${cy - 4} L${cx + 84} ${cy + 16} M${cx + 66} ${cy - 4} L${cx + 48} ${cy + 16}" ${st(2.5)}/>
      <path d="M${cx - 86} ${cy + 16} L${cx - 46} ${cy + 16} Q${cx - 66} ${cy + 30} ${cx - 86} ${cy + 16} Z" fill="${PAL.cyan}" ${st(3)}/>
      <path d="M${cx + 46} ${cy + 16} L${cx + 86} ${cy + 16} Q${cx + 66} ${cy + 30} ${cx + 46} ${cy + 16} Z" fill="${PAL.cyan}" ${st(3)}/>
      ${coinAt(cx - 78, cy + 8)}${coinAt(cx - 66, cy + 6)}${coinAt(cx - 54, cy + 8)}
      ${coinAt(cx + 54, cy + 8)}${coinAt(cx + 66, cy + 6)}${coinAt(cx + 78, cy + 8)}
    </g>`;
  }

  const S = {
    squares4x4: () => {
      const x0 = 116, y0 = 42, cell = 35;
      let out = `<rect x="${x0 - 8}" y="${y0 - 8}" width="${cell * 4 + 16}" height="${cell * 4 + 16}" rx="10" fill="#fff" ${st(4)}/>`;
      out += `<rect x="${x0}" y="${y0}" width="${cell * 2}" height="${cell * 2}" fill="${PAL.yellow}" fill-opacity=".45"/>`;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        out += `<rect x="${x0 + c * cell}" y="${y0 + r * cell}" width="${cell}" height="${cell}" fill="none" stroke="${(r + c) % 2 ? PAL.blue : INK}" stroke-width="2"/>`;
      }
      out += `<rect x="${x0}" y="${y0}" width="${cell * 4}" height="${cell * 4}" fill="none" stroke="${INK}" stroke-width="4"/>`;
      out += `<rect x="${x0 + cell}" y="${y0 + cell}" width="${cell * 2}" height="${cell * 2}" fill="none" stroke="${PAL.purple}" stroke-width="3" stroke-dasharray="7 5"/>`;
      out += `<g transform="translate(330 150)">
        <circle cx="0" cy="0" r="26" fill="#d0ebff" fill-opacity=".55" ${st(4)}/>
        <line x1="18" y1="18" x2="38" y2="38" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
      out += txt(200, 224, 'squares of every size', 15, INK);
      out += badge(330, 62, '?', PAL.yellow, 18);
      return svg(out);
    },

    handshakes: () => {
      const cx = 200, cy = 122, R = 74;
      const pts = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
      }
      let out = '';
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
        out += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="${PAL.purple}" stroke-width="2.5" stroke-dasharray="6 5" opacity=".7"/>`;
      }
      pts.forEach(([x, y], i) => {
        out += `<g transform="translate(${x} ${y}) scale(.38) translate(${-x} ${-y})">${kid(x, y, [PAL.teal, PAL.orange, PAL.pink, PAL.blue, PAL.purple][i], null, '#ffd8a8')}</g>`;
      });
      out += txt(200, 24, 'every pair shakes hands once', 14, PAL.purple);
      out += txt(200, 228, '5 friends', 15, INK);
      return svg(out);
    },

    digits100: () => {
      let out = `<path d="M40 46 Q120 32 196 50 L196 196 Q120 178 40 192 Z" fill="#fff" ${st(4)}/>
        <path d="M360 46 Q280 32 204 50 L204 196 Q280 178 360 192 Z" fill="#fff" ${st(4)}/>
        <path d="M196 50 L204 50 L204 196 L196 196 Z" fill="#e9ecef" ${st(3)}/>`;
      for (let i = 0; i < 10; i++) {
        out += txt(70 + (i % 4) * 32, 78 + Math.floor(i / 4) * 30, i + 1, 15, INK);
      }
      out += txt(150, 168, '…', 22, '#adb5bd');
      out += txt(255, 96, '98', 16, INK) + txt(255, 126, '99', 16, INK) + txt(255, 156, '100', 17, PAL.red);
      out += txt(200, 24, 'count the digits, not the pages', 14, INK);
      out += pill(200, 216, '100 pages', '#fff3bf', 112);
      return svg(out);
    },

    coins13: () => {
      let out = `<rect x="0" y="188" width="400" height="52" fill="#fff3bf"/>`;
      out += coin(96, 120, '5', 40);
      out += coin(200, 120, '2', 40);
      out += coin(304, 120, '1', 40);
      out += txt(96, 186, '5', 14, INK) + txt(200, 186, '2', 14, INK) + txt(304, 186, '1', 14, INK);
      out += txt(200, 30, 'coins you may use', 15, PAL.purple);
      out += `<g transform="translate(200 214)">
        <rect x="-70" y="-20" width="140" height="40" rx="20" fill="#fff" ${st(3)}/>
        ${txt(0, 8, 'make exactly 13', 17, INK)}</g>`;
      out += badge(348, 176, '?', PAL.yellow, 18);
      return svg(out);
    },

    cakecuts: () => {
      const cx = 178, cy = 116, r = 88;
      const P = (a) => [cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
      let out = `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="#f1c48f" ${st(4)}/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe8cc" ${st(3)}/>`;
      out += `<circle cx="${cx}" cy="${cy}" r="${r - 16}" fill="#fff3bf" fill-opacity=".65"/>`;
      [[200, 340], [260, 40], [120, 300]].forEach(([a, b]) => {
        const [x1, y1] = P(a), [x2, y2] = P(b);
        out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
      });
      [[150, 60], [40, 150], [320, 90]].forEach(([x, y]) => {
        out += `<circle cx="${x}" cy="${y}" r="7" fill="${PAL.red}" ${st(2)}/>`;
      });
      out += txt(178, 228, '3 straight cuts', 15, INK);
      out += badge(340, 60, '?', PAL.yellow, 18);
      out += txt(340, 108, 'pieces', 15, INK);
      return svg(out);
    },

    clockoverlap: () => {
      let out = clockFace(150, 112, 66, 12, 0, { question: false });
      out += `<line x1="150" y1="112" x2="150" y2="56" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <line x1="150" y1="112" x2="150" y2="58" stroke="${PAL.red}" stroke-width="4" stroke-linecap="round"/>`;
      out += txt(150, 206, 'both hands together', 14, INK);
      out += txt(306, 92, 'how many', 16, INK) + txt(306, 114, 'times in', 16, INK) + txt(306, 136, '12 hours?', 16, INK);
      out += badge(306, 176, '?', PAL.yellow, 20);
      return svg(out);
    },

    fib: () => {
      const u = 18, ox = 240, oy = 60;
      const rect = (ux, uy, w, h, fill, label) => {
        const x = ox + ux * u, y = oy + uy * u;
        return `<rect x="${x}" y="${y}" width="${w * u}" height="${h * u}" fill="${fill}" ${st(3)}/>
          ${txt(x + (w * u) / 2, y + (h * u) / 2 + Math.min(30, w * u / 4), label, Math.min(30, w * u / 3), INK)}`;
      };
      let out = '';
      out += rect(0, 0, 1, 1, PAL.pink, '1');
      out += rect(1, 0, 1, 1, PAL.orange, '1');
      out += rect(0, -2, 2, 2, PAL.yellow, '2');
      out += rect(2, -2, 3, 3, PAL.teal, '3');
      out += rect(-3, 1, 5, 5, PAL.blue, '5');
      out += rect(-8, -2, 8, 8, PAL.purple, '8');
      out += txt(200, 208, '1, 1, 2, 3, 5, 8, ?', 20, INK);
      return svg(out);
    },

    perimeter12: () => {
      const u = 11;
      const shape = (x, y, w, h, fill, label) => {
        let g = '';
        for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
          g += `<rect x="${x + c * u}" y="${y + r * u}" width="${u}" height="${u}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`;
        }
        g += `<rect x="${x}" y="${y}" width="${w * u}" height="${h * u}" fill="none" stroke="${INK}" stroke-width="3"/>`;
        g += txt(x + (w * u) / 2, y + h * u + 22, label, 14, INK);
        return g;
      };
      let out = shape(44, 74, 3, 4, PAL.teal, '3 × 4');
      out += shape(160, 74, 2, 6, PAL.yellow, '2 × 6');
      out += shape(268, 40, 1, 12, PAL.pink, '1 × 12');
      out += txt(200, 28, 'each rectangle uses 12 squares', 14, PAL.purple);
      out += txt(200, 226, 'which perimeter is impossible?', 15, INK);
      return svg(out);
    },

    labels: () => {
      const crate = (x, y, label, color, fruit) => `<g transform="translate(${x} ${y})">
        <rect x="-56" y="-40" width="112" height="80" rx="8" fill="#e9c46a" ${st(4)}/>
        <path d="M-56 -14 L56 -14 M-56 14 L56 14" ${st(2.5)}/>
        <rect x="-44" y="-74" width="88" height="30" rx="8" fill="#fff" ${st(3)}/>
        ${txt(0, -52, label, 14, color)}
        ${fruit}</g>`;
      const apples = `<circle cx="-16" cy="-4" r="11" fill="${PAL.red}" ${st(2.5)}/><circle cx="14" cy="-4" r="11" fill="${PAL.red}" ${st(2.5)}/>
        <path d="M-16 -14 L-16 -18 M14 -14 L14 -18" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
      const oranges = `<circle cx="-16" cy="-4" r="11" fill="${PAL.orange}" ${st(2.5)}/><circle cx="14" cy="-4" r="11" fill="${PAL.orange}" ${st(2.5)}/>`;
      const mixed = `<circle cx="-16" cy="-4" r="11" fill="${PAL.red}" ${st(2.5)}/><circle cx="14" cy="-4" r="11" fill="${PAL.orange}" ${st(2.5)}/>`;
      let out = `<rect x="0" y="0" width="400" height="240" fill="#fff9f0"/>`;
      out += crate(76, 130, 'APPLES', PAL.red, apples);
      out += crate(200, 130, 'ORANGES', PAL.orange, oranges);
      out += crate(324, 130, 'MIXED', PAL.purple, mixed);
      out += `<g transform="translate(200 196)"><rect x="-104" y="-20" width="208" height="40" rx="20" fill="#ffe3e3" ${st(3)}/>
        ${txt(0, 8, 'EVERY label is wrong!', 16, PAL.red)}</g>`;
      out += txt(200, 26, 'three boxes, three wrong labels', 14, PAL.purple);
      return svg(out);
    },

    weigh9: () => {
      let out = miniScale(200, 52);
      const coinAt = (x, y, q) => `<g><circle cx="${x}" cy="${y}" r="11" fill="${q ? '#fff3bf' : PAL.yellow}" ${st(2.5)}/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="${INK}">9</text></g>`;
      for (let i = 0; i < 3; i++) out += coinAt(74 + i * 30, 112, false) + coinAt(266 + i * 30, 112, false);
      out += `<rect x="0" y="196" width="400" height="44" fill="#fff3bf"/>`;
      for (let i = 0; i < 9; i++) out += coinAt(32 + i * 42, 218, i === 4);
      out += txt(200, 150, 'weigh 3 against 3', 14, INK);
      out += badge(344, 36, '?', PAL.yellow, 18);
      return svg(out);
    }
  };

  window.SKETCHES_34 = Object.assign(window.SKETCHES_34 || {}, S);
})();
