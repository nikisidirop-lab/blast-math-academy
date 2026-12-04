/* Grades 1 & 2 — sketches for the 3-point and 4-point missions. */
(function () {
  const B = window.SKETCH_BASE;
  const { INK, PAL, st, svg, star, cloud, sun, ladybug, cookie, coin, apple, orange, watermelon, cat, duck, kid, clockFace, badge, pill, arrow } = B;

  function bal(x, y, c, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <ellipse cx="0" cy="0" rx="16" ry="19" fill="${c}" ${st(3)}/>
      <path d="M-5 18 L0 23 L5 18" fill="${c}" ${st(3)}/>
      <ellipse cx="-5" cy="-6" rx="3.4" ry="5" fill="#fff" opacity=".55"/></g>`;
  }

  const S = {
    ladybugs: () => svg(`
      <rect x="0" y="198" width="400" height="42" rx="0" fill="#dcf7c8"/>
      ${[55, 150, 245, 340].map((x, i) => ladybug(x, 110, [5, 7, 6, 9][i], 'ABCD'[i])).join('')}
      <circle cx="196" cy="26" r="9" fill="${PAL.yellow}" ${st(2.5)}/>
      <circle cx="222" cy="18" r="6" fill="${PAL.pink}" ${st(2.5)}/>`),

    balloons: () => {
      const bunch = (x, cols) => {
        const pos = [[0, -62], [-26, -44], [26, -44], [-13, -88], [13, -88]];
        let out = '';
        pos.forEach((p, i) => {
          out += `<path d="M${p[0]} ${p[1] + 22} Q${p[0] * 0.5} ${p[1] + 50} 0 0" fill="none" stroke="${INK}" stroke-width="2"/>`;
          out += bal(p[0], p[1], cols[i]);
        });
        return `<g transform="translate(${x} 168)">${out}<circle cx="0" cy="0" r="5" fill="${INK}"/></g>`;
      };
      return svg(`
        ${cloud(70, 36, 1)} ${cloud(330, 30, 0.8)}
        ${bunch(78, [PAL.pink, PAL.blue, PAL.yellow, PAL.purple, PAL.green])}
        ${bunch(200, [PAL.orange, PAL.teal, PAL.pink, PAL.blue, PAL.yellow])}
        ${bunch(322, [PAL.purple, PAL.green, PAL.orange, PAL.red, PAL.cyan])}
        <text x="200" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">3 bunches · 5 balloons each</text>`);
    },

    numberpath: () => {
      const stones = [[55, 196, '4'], [118, 172, '6'], [181, 146, '8'], [244, 120, null], [312, 96, '12']];
      let out = `<path d="M20 220 Q140 210 370 70" fill="none" stroke="${PAL.sand}" stroke-width="16" stroke-linecap="round" opacity=".8"/>`;
      stones.forEach(([x, y, n]) => {
        out += `<ellipse cx="${x}" cy="${y}" rx="32" ry="19" fill="#f1e3c8" ${st(3)}/>`;
        if (n) out += `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="23" font-weight="700" fill="${INK}">${n}</text>`;
      });
      out += `<g transform="translate(244 118)">
        ${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return `<circle cx="${Math.cos(a) * 21}" cy="${Math.sin(a) * 21}" r="13" fill="${PAL.pink}" ${st(2.5)}/>`; }).join('')}
        <circle cx="0" cy="0" r="17" fill="${PAL.yellow}" ${st(3)}/>
        <text x="0" y="8" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="${INK}">?</text></g>`;
      out += `<g transform="translate(28 186)">
        <ellipse cx="0" cy="8" rx="19" ry="14" fill="${PAL.green}" ${st(3)}/>
        <circle cx="-8" cy="-6" r="6" fill="#fff" ${st(2.5)}/><circle cx="8" cy="-6" r="6" fill="#fff" ${st(2.5)}/>
        <circle cx="-8" cy="-6" r="2.4" fill="${INK}"/><circle cx="8" cy="-6" r="2.4" fill="${INK}"/>
        <path d="M-6 10 Q0 16 6 10" fill="none" ${st(2.4)}/></g>`;
      out += `<path d="M330 40 l5 12 12 2 -9 9 2 12 -10 -6 -10 6 2 -12 -9 -9 12 -2 z" fill="${PAL.yellow}" ${st(2)}/>`;
      return svg(out);
    },

    cookies: () => {
      let out = `<ellipse cx="200" cy="158" rx="118" ry="56" fill="#ffffff" ${st(4)}/>
        <ellipse cx="200" cy="152" rx="98" ry="44" fill="${PAL.cream}" ${st(3)}/>`;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        out += cookie(200 + Math.cos(a) * 62, 152 + Math.sin(a) * 28, 16);
      }
      out += cookie(200, 152, 16);
      const face = (x, flip) => `<g transform="translate(${x} 218) scale(${flip} 1)">
        <circle cx="0" cy="0" r="26" fill="#ffd8a8" ${st(3)}/>
        <path d="M-25 -6 Q-22 -28 0 -26 Q22 -28 25 -6 Q12 -16 0 -13 Q-12 -16 -25 -6 Z" fill="#5c3d2e" ${st(2.5)}/>
        <circle cx="-8" cy="-2" r="3" fill="${INK}"/><circle cx="8" cy="-2" r="3" fill="${INK}"/>
        <path d="M-6 8 Q0 13 6 8" fill="none" ${st(2.4)}/></g>`;
      out += face(28, 1) + face(372, -1);
      return svg(out);
    },

    grid2x2: () => {
      const colors = [PAL.pink, PAL.yellow, PAL.teal, PAL.blue];
      let out = '';
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        out += `<rect x="${118 + c * 72}" y="${48 + r * 72}" width="72" height="72" fill="${colors[r * 2 + c]}" ${st(4)}/>`;
      }
      out += `<circle cx="300" cy="66" r="8" fill="${PAL.yellow}" ${st(2.5)}/>
        <circle cx="78" cy="190" r="10" fill="${PAL.pink}" ${st(2.5)}/>
        <path d="M330 176 l5 11 12 2 -9 9 2 12 -10 -6 -10 6 2 -12 -9 -9 12 -2 z" fill="${PAL.orange}" ${st(2)}/>`;
      return svg(out);
    },

    pattern: () => {
      const items = ['star', 'circle', 'star', 'circle', 'star'];
      let out = '';
      items.forEach((t, i) => {
        const x = 44 + i * 64;
        out += t === 'star'
          ? star(x, 116, 22, i % 2 ? PAL.yellow : PAL.orange)
          : `<circle cx="${x}" cy="116" r="20" fill="${PAL.teal}" ${st(3)}/>`;
      });
      out += `<rect x="336" y="90" width="52" height="52" rx="12" fill="#fff" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/>
        <text x="362" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="30" font-weight="700" fill="${INK}">?</text>`;
      out += `<text x="200" y="205" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">star · circle · star · circle · star · ?</text>`;
      return svg(out);
    },

    clock3: () => svg(`
      ${clockFace(105, 112, 54, 3, 0, { label: 'now: 3 o’clock', rim: PAL.purple })}
      ${arrow(178, 112, 222, 112, PAL.orange, 5)}
      ${pill(200, 76, '+2 hours', PAL.cream, 92)}
      ${clockFace(292, 112, 54, null, 0, { question: true, rim: PAL.blue })}`),

    bignum: () => {
      const data = [[55, '9', PAL.pink], [150, '12', PAL.blue], [245, '19', PAL.teal], [340, '21', PAL.orange]];
      let out = '';
      data.forEach(([x, n, c]) => {
        out += `<path d="M${x} 150 Q${x - 8} 178 ${x} 196" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
        out += `<ellipse cx="${x}" cy="92" rx="34" ry="40" fill="${c}" ${st(4)}/>`;
        out += `<path d="M${x - 8} 129 L${x} 138 L${x + 8} 129" fill="${c}" ${st(3)}/>`;
        out += `<text x="${x}" y="104" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="28" font-weight="700" fill="${INK}">${n}</text>`;
      });
      out += cloud(60, 30, 0.7) + cloud(330, 26, 0.6);
      return svg(out);
    },

    legs: () => {
      let out = `<rect x="0" y="196" width="400" height="44" fill="#b2f2bb"/>
        <path d="M0 196 Q100 186 200 196 T400 196" fill="none" stroke="#8ce99a" stroke-width="6"/>`;
      out += cat(62, 200, 0.92, PAL.orange);
      out += cat(152, 200, 0.92, '#ffd8a8');
      out += cat(242, 200, 0.92, PAL.purple);
      out += duck(330, 200, 0.95);
      out += duck(374, 200, 0.8);
      out += `<text x="200" y="30" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">3 cats and 2 ducks</text>`;
      return svg(out);
    },

    balance: () => {
      const left = `<g transform="translate(0 -12) scale(.62)">${watermelon(0, 0, 1)}</g>`;
      const right = `${orange(-17, -14, 0.55)}${orange(15, -14, 0.55)}${orange(0, 2, 0.55)}`;
      let out = B.scale(200, 62, left, right);
      out += `<text x="108" y="70" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">1 melon</text>`;
      out += `<text x="292" y="70" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">3 oranges</text>`;
      out += `<line x1="40" y1="186" x2="360" y2="186" stroke="#d0b89a" stroke-width="3" stroke-dasharray="6 6"/>`;
      out += `<g transform="translate(112 214) scale(.55)">${watermelon(0, 0, 1)}</g>
        <g transform="translate(178 214) scale(.55)">${watermelon(0, 0, 1)}</g>`;
      out += `<text x="228" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="26" font-weight="700" fill="${INK}">=</text>`;
      out += badge(292, 212, '?', PAL.yellow, 22);
      return svg(out);
    },

    stickers: () => {
      const card = (x, fill) => `<rect x="${x}" y="56" width="96" height="120" rx="14" fill="${fill}" ${st(4)}/>`;
      let out = card(12, '#fff9f0') + card(152, '#fff9f0') + card(292, '#fff9f0');
      for (let i = 0; i < 12; i++) {
        out += star(31 + (i % 3) * 29, 80 + Math.floor(i / 3) * 27, 10, PAL.yellow);
      }
      out += `<text x="200" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="46" font-weight="700" fill="${INK}">9</text>`;
      out += `<text x="340" y="132" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="50" font-weight="700" fill="${INK}">?</text>`;
      out += arrow(116, 116, 144, 116, PAL.red, 4) + pill(130, 84, '−3', '#ffe3e3', 44);
      out += arrow(256, 116, 284, 116, PAL.green, 4) + pill(270, 84, '+5', '#d3f9d8', 44);
      out += `<text x="60" y="200" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">Ben</text>`;
      out += `<text x="340" y="200" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">now</text>`;
      return svg(out);
    },

    skip5: () => {
      const pts = [[48, 194, '5'], [110, 172, '10'], [172, 150, '15'], [234, 128, '20'], [300, 106, null]];
      let out = `<path d="M18 214 Q160 210 380 74" fill="none" stroke="#ffe8cc" stroke-width="18" stroke-linecap="round"/>`;
      pts.forEach(([x, y, n]) => {
        out += `<ellipse cx="${x}" cy="${y}" rx="31" ry="18" fill="#fff4e0" ${st(3)}/>`;
        if (n) out += `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="${INK}">${n}</text>`;
      });
      out += `<g transform="translate(300 104)">
        <circle cx="0" cy="0" r="20" fill="${PAL.blue}" ${st(3)}/>
        <text x="0" y="8" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="26" font-weight="700" fill="#fff">?</text></g>`;
      out += `<g transform="translate(348 62) rotate(18)">
        <path d="M0 -26 Q14 -8 14 6 L-14 6 Q-14 -8 0 -26 Z" fill="#fff" ${st(3)}/>
        <circle cx="0" cy="-4" r="6" fill="${PAL.cyan}" ${st(2)}/>
        <path d="M-14 6 L-24 20 L-8 14 Z M14 6 L24 20 L8 14 Z" fill="${PAL.red}" ${st(2.5)}/>
        <path d="M-6 6 L6 6 L0 24 Z" fill="${PAL.orange}" ${st(2)}/></g>`;
      return svg(out);
    },

    rect6: () => {
      const cols = [PAL.pink, PAL.yellow, PAL.teal];
      let out = '';
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        out += `<rect x="${80 + c * 80}" y="${50 + r * 75}" width="80" height="75" fill="${cols[c]}" ${st(4)}/>`;
      }
      out += `<text x="200" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">3 squares in each row · 2 rows</text>`;
      return svg(out);
    },

    age: () => {
      const bubble = (x, y, text, w) => `<g><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="18" fill="#fff" ${st(3)}/>
        <path d="M${x - 10} ${y + 20} L${x} ${y + 34} L${x + 10} ${y + 20}" fill="#fff" ${st(3)}/>
        <text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">${text}</text></g>`;
      return svg(`
        <rect x="0" y="204" width="400" height="36" fill="#d0ebff"/>
        ${kid(92, 198, PAL.teal, 'Sam', '#ffd8a8')}
        ${kid(268, 198, PAL.pink, 'Sister', '#ffd8a8')}
        ${bubble(96, 52, 'I am 7', 100)}
        ${bubble(286, 52, 'I am 3 years older', 156)}
        ${pill(200, 218, 'In 2 years: ?', PAL.cream, 128)}
        <circle cx="358" cy="70" r="12" fill="${PAL.yellow}" ${st(2.5)}/>
        <path d="M358 58 L358 70 L366 76" fill="none" ${st(2.5)}/>`);
    },

    coins: () => svg(`
      <ellipse cx="200" cy="150" rx="72" ry="50" fill="${PAL.pink}" ${st(4)}/>
      <path d="M132 128 Q108 118 112 100" fill="none" ${st(4)}/>
      <circle cx="262" cy="132" r="34" fill="${PAL.pink}" ${st(4)}/>
      <path d="M238 106 L232 88 L252 98 Z" fill="${PAL.pink}" ${st(3)}/>
      <ellipse cx="288" cy="136" rx="15" ry="11" fill="#ffc9de" ${st(3)}/>
      <circle cx="283" cy="136" r="2.5" fill="${INK}"/><circle cx="293" cy="136" r="2.5" fill="${INK}"/>
      <circle cx="268" cy="120" r="3" fill="${INK}"/><circle cx="258" cy="124" r="3" fill="${INK}"/>
      <path d="M248 160 L248 176 M268 162 L268 178" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <rect x="196" y="112" width="34" height="16" rx="8" fill="#fff" opacity=".5"/>
      <text x="213" y="125" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">bank</text>
      ${coin(64, 78, '10', 22)} ${coin(116, 54, '10', 22)} ${coin(310, 56, '5', 22)}
      ${coin(352, 106, '2', 20)} ${coin(342, 176, '1', 20)}
      ${coin(58, 150, '?', 20)}`),

    symmetry: () => svg(`
      <rect x="96" y="34" width="152" height="152" rx="6" fill="${PAL.cyan}" ${st(4)}/>
      <line x1="172" y1="26" x2="172" y2="194" stroke="${PAL.red}" stroke-width="4" stroke-dasharray="9 7"/>
      <path d="M230 60 Q270 60 270 100" fill="none" stroke="${PAL.orange}" stroke-width="4" stroke-linecap="round"/>
      <polygon points="270,100 264,88 276,88" fill="${PAL.orange}"/>
      ${arrow(250, 190, 290, 190, PAL.purple, 4)}
      <text x="330" y="196" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">fold?</text>
      ${badge(320, 96, '?', PAL.yellow, 24)}
      <text x="172" y="216" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">one matching fold</text>`),

    weekday: () => svg(`
      <rect x="100" y="30" width="200" height="168" rx="14" fill="#fff" ${st(4)}/>
      <rect x="100" y="30" width="200" height="42" rx="14" fill="${PAL.red}" ${st(4)}/>
      <rect x="100" y="58" width="200" height="14" fill="${PAL.red}"/>
      <text x="200" y="59" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="#fff">MAY</text>
      <text x="200" y="124" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="30" font-weight="700" fill="${INK}">TUESDAY</text>
      <text x="200" y="156" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="#868e96">today</text>
      <path d="M318 70 Q352 118 318 170" fill="none" stroke="${PAL.orange}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="318,170 308,158 322,154" fill="${PAL.orange}"/>
      ${pill(346, 200, '7 days', PAL.cream, 78)}
      <text x="66" y="110" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">+7</text>
      <text x="66" y="132" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">days</text>
      ${arrow(58, 146, 90, 160, PAL.purple, 3)}`),

    cubes: () => {
      const colors = [PAL.pink, PAL.yellow, PAL.teal, PAL.blue, PAL.purple, PAL.orange];
      let out = '';
      const block = (x, y, c) => `<g><rect x="${x}" y="${y}" width="60" height="50" rx="5" fill="${c}" ${st(4)}/>
        <rect x="${x + 8}" y="${y + 8}" width="44" height="10" rx="5" fill="#fff" opacity=".35"/></g>`;
      out += block(100, 150, colors[0]) + block(160, 150, colors[1]) + block(220, 150, colors[2]);
      out += block(100, 100, colors[3]) + block(160, 100, colors[4]);
      out += block(100, 50, colors[5]);
      out += `<line x1="80" y1="200" x2="300" y2="200" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      out += `<text x="330" y="110" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">3 + 2 + 1</text>`;
      out += `<text x="330" y="134" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">= ?</text>`;
      return svg(out);
    },

    half: () => {
      let out = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const shaded = c < 2;
        out += `<rect x="${110 + c * 46}" y="${54 + r * 46}" width="46" height="46" fill="${shaded ? '#a9682f' : '#e8c39e'}" ${st(3)}/>`;
      }
      out += `<text x="202" y="140" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="#fff">half = 6</text>`;
      out += `<text x="316" y="132" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="${INK}">?</text>`;
      out += `<text x="200" y="216" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">the whole bar</text>`;
      return svg(out);
    },

    line: () => svg(`
      <line x1="30" y1="204" x2="370" y2="204" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M34 204 L34 140" ${st(4)}/><path d="M34 140 L74 152 L34 166 Z" fill="${PAL.red}" ${st(3)}/>
      <text x="54" y="134" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">START</text>
      ${kid(140, 200, PAL.teal, 'Ana', '#ffd8a8')}
      ${kid(232, 200, PAL.orange, 'Bo', '#ffd8a8')}
      ${kid(324, 200, PAL.purple, 'Cy', '#ffd8a8')}
      <text x="140" y="44" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">1st</text>
      <text x="232" y="44" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">2nd</text>
      <text x="324" y="44" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">3rd</text>
      ${badge(140, 76, '?', PAL.yellow, 18)}
      <text x="232" y="80" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#c92a2a">Bo is last</text>`)
  };

  window.SKETCHES_12 = Object.assign(window.SKETCHES_12 || {}, S);
})();
