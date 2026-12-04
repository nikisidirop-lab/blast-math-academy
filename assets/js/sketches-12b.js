/* Grades 1 & 2 — sketches for the 5-point mission. */
(function () {
  const B = window.SKETCH_BASE;
  const { INK, PAL, st, svg, star, cloud, sun, apple, orange, cherry, cat, kid, clockFace, badge, pill, arrow } = B;

  function dog(x, y, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M22 -18 Q38 -30 32 -42" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="0" cy="-20" rx="24" ry="15" fill="#d9a066" ${st(3)}/>
      <path d="M-16 -5 L-16 2 M-6 -5 L-6 2 M7 -5 L7 2 M17 -5 L17 2" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="2" cy="-46" r="14" fill="#d9a066" ${st(3)}/>
      <ellipse cx="-14" cy="-46" rx="6" ry="12" fill="#a9682f" ${st(3)}/>
      <circle cx="8" cy="-48" r="2.2" fill="${INK}"/>
      <ellipse cx="14" cy="-40" rx="6" ry="4" fill="${INK}"/>
      <path d="M2 -44 Q6 -40 10 -42" fill="none" ${st(2)}/>
    </g>`;
  }

  const S = {
    magicsquare: () => {
      const nums = [[8, 1, 6], [3, 5, 7], [4, 9, '?']];
      let out = `<text x="200" y="22" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${PAL.purple}">every row, column and diagonal adds up to 15</text>`;
      out += `<rect x="95" y="34" width="174" height="174" rx="10" fill="#fff" ${st(4)}/>`;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const x = 95 + c * 58, y = 34 + r * 58;
        const v = nums[r][c];
        out += `<rect x="${x}" y="${y}" width="58" height="58" fill="${v === '?' ? '#fff3bf' : (r + c) % 2 ? '#f8f0ff' : '#eef7ff'}" ${st(3)}/>`;
        out += `<text x="${x + 29}" y="${y + 40}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="28" font-weight="700" fill="${INK}">${v}</text>`;
      }
      out += `<text x="288" y="68" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${PAL.purple}">15</text>`;
      out += `<text x="288" y="126" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${PAL.purple}">15</text>`;
      out += `<text x="288" y="184" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">?</text>`;
      out += `<text x="124" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${PAL.purple}">15</text>`;
      out += `<text x="182" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${PAL.purple}">15</text>`;
      out += `<text x="240" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">?</text>`;
      return svg(out);
    },

    rabbits: () => {
      let out = `<rect x="0" y="0" width="400" height="240" fill="#e7f5ff"/>
        <rect x="0" y="168" width="400" height="72" fill="#b2f2bb"/>`;
      out += sun(352, 40, 16);
      out += `<g transform="translate(280 96)">
        <rect x="-62" y="0" width="124" height="86" fill="${PAL.red}" ${st(4)}/>
        <path d="M-74 4 L0 -44 L74 4 Z" fill="#c92a2a" ${st(4)}/>
        <rect x="-20" y="34" width="40" height="52" rx="4" fill="#fff3bf" ${st(3)}/>
        <path d="M-20 34 L20 86 M20 34 L-20 86" ${st(2)}/>
        <rect x="-40" y="30" width="16" height="16" fill="#fff3bf" ${st(2.5)}/></g>`;
      out += `<rect x="24" y="26" width="150" height="64" rx="12" fill="#fff" ${st(4)}/>
        <text x="99" y="52" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">5 animals</text>
        <text x="99" y="76" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${PAL.red}">14 legs</text>`;
      for (let i = 0; i < 5; i++) {
        const x = 34 + i * 44;
        out += `<circle cx="${x}" cy="164" r="15" fill="#ffe8cc" ${st(3)}/>
          <circle cx="${x - 5}" cy="162" r="2.4" fill="${INK}"/><circle cx="${x + 5}" cy="162" r="2.4" fill="${INK}"/>
          <path d="M${x - 4} 170 Q${x} 174 ${x + 4} 170" fill="none" ${st(2)}/>`;
      }
      out += `<rect x="14" y="174" width="372" height="10" rx="5" fill="#e9c46a" ${st(3)}/>
        <rect x="14" y="198" width="372" height="10" rx="5" fill="#e9c46a" ${st(3)}/>`;
      for (let i = 0; i < 11; i++) out += `<rect x="${20 + i * 36}" y="174" width="9" height="46" rx="3" fill="#e9c46a" ${st(2.5)}/>`;
      out += `<text x="200" y="234" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">rabbits + chickens = 5 animals</text>`;
      return svg(out);
    },

    riddle45: () => svg(`
      <g transform="translate(80 56)">
        <rect x="0" y="46" width="176" height="110" rx="10" fill="${PAL.brown}" ${st(4)}/>
        <path d="M0 58 Q88 -16 176 58 L176 64 L0 64 Z" fill="#a9682f" ${st(4)}/>
        <rect x="66" y="86" width="44" height="42" rx="6" fill="${PAL.yellow}" ${st(3)}/>
        <path d="M74 86 Q88 62 102 86" fill="none" ${st(4)}/>
        <circle cx="88" cy="106" r="4" fill="${INK}"/>
      </g>
      ${pill(318, 80, 'digits add up to 9', PAL.cream, 140)}
      ${pill(318, 124, '40 < n < 50', '#e7f5ff', 116)}
      ${badge(318, 178, '?', PAL.yellow, 22)}
      <circle cx="54" cy="196" r="10" fill="${PAL.pink}" ${st(2.5)}/>
      <circle cx="352" cy="26" r="7" fill="${PAL.teal}" ${st(2.5)}/>`),

    blocks: () => {
      const groups = [{ n: 1, x: 54, label: '1st' }, { n: 2, x: 148, label: '2nd' }, { n: 3, x: 250, label: '3rd' }, { n: 5, x: 350, label: '5th', q: true }];
      let out = '';
      groups.forEach(g => {
        const bw = 15, bh = 14;
        const bottom = g.n + 1, top = g.n;
        const totalW = bottom * bw;
        const startX = g.x - totalW / 2;
        for (let i = 0; i < bottom; i++) out += `<rect x="${startX + i * bw}" y="${172 - bh}" width="${bw - 1.5}" height="${bh - 1.5}" rx="2" fill="${g.q ? '#dee2e6' : PAL.orange}" ${st(2)}/>`;
        for (let i = 0; i < top; i++) out += `<rect x="${g.x - (top * bw) / 2 + i * bw}" y="${172 - 2 * bh}" width="${bw - 1.5}" height="${bh - 1.5}" rx="2" fill="${g.q ? '#dee2e6' : PAL.yellow}" ${st(2)}/>`;
        out += `<text x="${g.x}" y="198" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">${g.label}</text>`;
        out += g.q
          ? `<text x="${g.x}" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="26" font-weight="700" fill="${INK}">?</text>`
          : `<text x="${g.x}" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="22" font-weight="700" fill="${PAL.red}">${2 * g.n + 1}</text>`;
      });
      out += `<line x1="20" y1="174" x2="382" y2="174" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      return svg(out);
    },

    candy: () => {
      let out = `<rect x="118" y="52" width="132" height="146" rx="26" fill="#e7f5ff" fill-opacity=".7" ${st(4)}/>
        <rect x="132" y="38" width="104" height="22" rx="10" fill="${PAL.purple}" ${st(3)}/>`;
      const cols = [PAL.pink, PAL.yellow, PAL.teal, PAL.orange, PAL.blue];
      for (let i = 0; i < 17; i++) {
        const c = i % 4, r = Math.floor(i / 4);
        const x = 142 + c * 24, y = 78 + r * 26;
        out += `<g><circle cx="${x}" cy="${y}" r="8" fill="${cols[i % 5]}" ${st(2)}/>
          <path d="M${x - 12} ${y} L${x - 8} ${y - 5} L${x - 8} ${y + 5} Z M${x + 12} ${y} L${x + 8} ${y - 5} L${x + 8} ${y + 5} Z" fill="${cols[i % 5]}" ${st(1.5)}/></g>`;
      }
      out += `<text x="184" y="228" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">17 candies</text>`;
      out += `<g transform="translate(318 132)">
        <path d="M-30 20 L-24 -40 L24 -40 L30 20 Z" fill="#fff9f0" ${st(4)}/>
        <path d="M-24 -40 L-34 -56 L-14 -50 Z M24 -40 L34 -56 L14 -50 Z" fill="${PAL.orange}" ${st(3)}/>
        <text x="0" y="4" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">5</text>
        <text x="0" y="24" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11" font-weight="700" fill="${INK}">per bag</text></g>`;
      return svg(out);
    },

    movie: () => svg(`
      ${clockFace(80, 108, 44, 4, 0)}
      ${arrow(132, 108, 168, 108, PAL.orange, 4)}
      <rect x="172" y="86" width="104" height="52" rx="8" fill="${INK}" ${st(3)}/>
      <rect x="178" y="92" width="92" height="40" rx="4" fill="#fff9f0"/>
      <text x="224" y="118" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="${INK}">90 min</text>
      ${arrow(282, 108, 308, 108, PAL.orange, 4)}
      ${clockFace(348, 108, 38, null, 0, { question: true, rim: PAL.blue })}
      <text x="200" y="196" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">90 minutes = 1 hour 30 minutes</text>`),

    fruit: () => {
      let out = B.scale(200, 54, `${apple(-18, 20, 0.72)}${apple(18, 20, 0.72)}`, `${cherry(-22, 26)}${cherry(6, 26)}`);
      out += `<text x="200" y="176" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">2 apples = 6 cherries</text>`;
      out += `<g transform="translate(120 214)">${apple(0, 0, 0.75)}</g>`;
      out += `<text x="176" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="26" font-weight="700" fill="${INK}">=</text>`;
      out += badge(236, 212, '?', PAL.yellow, 20);
      out += `<text x="298" y="218" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">cherries</text>`;
      return svg(out);
    },

    grid2x3: () => {
      let out = `<rect x="92" y="46" width="216" height="144" fill="#fff" ${st(4)}/>`;
      const cols = [PAL.blue, PAL.pink, PAL.teal];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        out += `<rect x="${92 + c * 72}" y="${46 + r * 72}" width="72" height="72" fill="${cols[c]}" ${st(3)}/>`;
      }
      out += `<g transform="translate(336 168)">
        <circle cx="0" cy="0" r="24" fill="#d0ebff" fill-opacity=".6" ${st(4)}/>
        <line x1="17" y1="17" x2="34" y2="34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
      out += `<text x="200" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">count small squares… and bigger ones too</text>`;
      return svg(out);
    },

    pets: () => {
      const kidAt = (x, shirt, label) => `<g transform="translate(${x} 120) scale(.68) translate(${-x} -120)">${kid(x, 120, shirt, label, '#ffd8a8')}</g>`;
      const bubble = (x, text, w) => `<g><rect x="${x - w / 2}" y="8" width="${w}" height="32" rx="16" fill="#fff" ${st(3)}/>
        <path d="M${x - 7} 40 L${x} 52 L${x + 7} 40" fill="#fff" ${st(3)}/>
        <text x="${x}" y="30" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">${text}</text></g>`;
      let out = `<rect x="0" y="196" width="400" height="44" fill="#fff3bf"/>`;
      out += kidAt(96, PAL.teal, 'Ana') + kidAt(200, PAL.orange, 'Ben') + kidAt(304, PAL.purple, 'Cara');
      out += bubble(96, 'no fur!', 78) + bubble(200, 'woof!', 70) + bubble(304, '?', 44);
      out += cat(96, 238, 0.66, PAL.orange);
      out += dog(200, 238, 0.66);
      out += `<g transform="translate(304 224)">
        <path d="M-26 0 Q-26 -24 0 -24 Q26 -24 26 0 Z" fill="#a5d8ff" fill-opacity=".6" ${st(3)}/>
        <path d="M-32 0 L32 0" ${st(3)}/>
        <ellipse cx="0" cy="-10" rx="13" ry="7" fill="${PAL.orange}" ${st(2.5)}/>
        <path d="M13 -10 L21 -15 L21 -5 Z" fill="${PAL.orange}" ${st(2)}/>
        <circle cx="-6" cy="-11" r="1.6" fill="${INK}"/>
        <circle cx="-12" cy="-18" r="2" fill="#fff"/><circle cx="5" cy="-19" r="1.5" fill="#fff"/></g>`;
      return svg(out);
    },

    snail: () => {
      let out = `<rect x="96" y="34" width="212" height="180" rx="6" fill="#ffe8cc" ${st(4)}/>`;
      for (let i = 1; i < 5; i++) out += `<line x1="96" y1="${34 + i * 30}" x2="308" y2="${34 + i * 30}" stroke="#f1c48f" stroke-width="2"/>`;
      for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
        if ((r + c) % 2) continue;
        out += `<line x1="${96 + c * 53 + 26}" y1="${34 + r * 30}" x2="${96 + c * 53 + 26}" y2="${64 + r * 30}" stroke="#f1c48f" stroke-width="2"/>`;
      }
      for (let i = 0; i <= 9; i++) {
        out += `<line x1="84" y1="${208 - i * 18}" x2="96" y2="${208 - i * 18}" stroke="${INK}" stroke-width="2.5"/>
          <text x="76" y="${212 - i * 18}" text-anchor="end" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="${INK}">${i}</text>`;
      }
      out += `<g transform="translate(210 200)">
        <path d="M-34 8 Q-46 8 -46 -2 Q-46 -12 -36 -8" fill="none" ${st(3)}/>
        <ellipse cx="0" cy="0" rx="34" ry="12" fill="#d8f5a2" ${st(3)}/>
        <circle cx="-14" cy="-10" r="17" fill="${PAL.yellow}" ${st(3)}/>
        <path d="M-14 -10 m-10 0 a10 10 0 1 1 20 0 a7 7 0 1 1 -14 0 a4 4 0 1 1 8 0" fill="none" ${st(2.2)}/>
        <path d="M-28 -22 L-30 -38 M-20 -24 L-18 -40" ${st(2.5)}/>
        <circle cx="-30" cy="-40" r="3" fill="${INK}"/><circle cx="-18" cy="-42" r="3" fill="${INK}"/>
        <circle cx="-30" cy="-34" r="2" fill="${INK}"/></g>`;
      out += sun(340, 44, 12);
      out += `<path d="M342 76 A16 16 0 1 0 356 92 A12 12 0 1 1 342 76 Z" fill="${PAL.purple}" ${st(2.5)}/>`;
      out += arrow(330, 130, 330, 96, PAL.orange, 3);
      out += `<text x="352" y="122" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">+3</text>`;
      out += arrow(340, 168, 340, 202, PAL.purple, 3);
      out += `<text x="354" y="192" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">−1</text>`;
      return svg(out);
    }
  };

  window.SKETCHES_12 = Object.assign(window.SKETCHES_12 || {}, S);
})();
