/* Grades 3 & 4 — sketches for the 3-point and 4-point missions. */
(function () {
  const B = window.SKETCH_BASE;
  const { INK, PAL, st, svg, star, cloud, sun, apple, rabbit, duck, coin, kid, clockFace, badge, pill, arrow } = B;

  const S = {
    digit1: () => {
      let out = `<rect x="40" y="34" width="270" height="176" rx="12" fill="#fff" ${st(4)}/>`;
      for (let i = 1; i <= 20; i++) {
        const c = (i - 1) % 5, r = Math.floor((i - 1) / 5);
        out += `<rect x="${52 + c * 50}" y="${48 + r * 39}" width="46" height="35" rx="6" fill="${i % 2 ? '#eef7ff' : '#fff4e6'}" ${st(2)}/>
          <text x="${75 + c * 50}" y="${72 + r * 39}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">${i}</text>`;
      }
      out += `<g transform="translate(330 160)">
        <circle cx="0" cy="0" r="30" fill="#d0ebff" fill-opacity=".55" ${st(4)}/>
        <line x1="21" y1="21" x2="44" y2="44" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`;
      out += `<text x="200" y="228" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">count every 1 — even inside bigger numbers</text>`;
      return svg(out);
    },

    pizza: () => {
      const cx = 158, cy = 116, r = 92;
      const pt = (a, rad) => [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
      let out = `<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#e8a90c" ${st(4)}/>`;
      for (let i = 0; i < 8; i++) {
        const a1 = -Math.PI / 2 + (i * Math.PI) / 4 + 0.03;
        const a2 = -Math.PI / 2 + ((i + 1) * Math.PI) / 4 - 0.03;
        const [x1, y1] = pt(a1, r);
        const [x2, y2] = pt(a2, r);
        const eaten = i >= 5;
        out += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${eaten ? '#fff4e6' : '#ffd43b'}" ${st(3)} ${eaten ? 'stroke-dasharray="7 6"' : ''}/>`;
        if (!eaten) {
          const am = (a1 + a2) / 2;
          const [px, py] = pt(am, r * 0.58);
          out += `<circle cx="${px}" cy="${py}" r="8" fill="${PAL.red}" ${st(2)}/>`;
          const [qx, qy] = pt(am, r * 0.28);
          out += `<circle cx="${qx}" cy="${qy}" r="6" fill="${PAL.red}" ${st(2)}/>`;
        }
      }
      out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="4"/>`;
      out += pill(330, 64, '3 slices eaten', '#ffe3e3', 128);
      out += `<text x="330" y="118" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="${INK}">?</text>
        <text x="330" y="140" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">left</text>
        <text x="330" y="180" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">8 slices</text>`;
      return svg(out);
    },

    perimeter: () => {
      let out = `<rect x="112" y="66" width="156" height="104" fill="#d0ebff" fill-opacity=".5" ${st(4)}/>`;
      for (let i = 1; i < 6; i++) out += `<line x1="${112 + i * 26}" y1="66" x2="${112 + i * 26}" y2="170" stroke="#a5d8ff" stroke-width="1.5"/>`;
      for (let i = 1; i < 4; i++) out += `<line x1="112" y1="${66 + i * 26}" x2="268" y2="${66 + i * 26}" stroke="#a5d8ff" stroke-width="1.5"/>`;
      out += `<rect x="104" y="58" width="172" height="120" rx="8" fill="none" stroke="${PAL.orange}" stroke-width="3" stroke-dasharray="8 7"/>`;
      out += `<text x="190" y="44" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">6 cm</text>`;
      out += `<text x="72" y="124" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}" transform="rotate(-90 72 124)">4 cm</text>`;
      out += `<text x="190" y="206" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${PAL.orange}">walk all the way around</text>`;
      out += arrow(320, 80, 320, 140, PAL.purple, 4);
      out += badge(320, 180, '?', PAL.yellow, 20);
      return svg(out);
    },

    chocolate: () => {
      let out = `<rect x="96" y="34" width="200" height="172" rx="8" fill="#8a5a2b" ${st(4)}/>`;
      for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) {
        out += `<rect x="${104 + c * 23}" y="${42 + r * 22}" width="21" height="20" rx="3" fill="#a9682f" ${st(1.5)}/>`;
      }
      out += `<text x="316" y="120" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}" transform="rotate(90 316 120)">7 rows</text>`;
      out += `<text x="196" y="224" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">8 squares in each row</text>`;
      out += badge(342, 60, '?', PAL.yellow, 18);
      return svg(out);
    },

    change: () => {
      let out = `<g transform="translate(120 120)">
        <rect x="-62" y="-54" width="124" height="112" rx="8" fill="${PAL.teal}" ${st(4)}/>
        <rect x="-52" y="-44" width="104" height="92" rx="4" fill="#fff" ${st(2)}/>
        <rect x="-62" y="-54" width="18" height="112" fill="#38a169" ${st(3)}/>
        <text x="4" y="-6" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">MATH</text>
        <text x="4" y="16" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">STORIES</text></g>`;
      out += `<g transform="translate(120 200)"><rect x="-32" y="-16" width="64" height="32" rx="8" fill="#fff3bf" ${st(3)}/>
        <text x="0" y="7" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">38 crowns</text></g>`;
      out += `<g transform="translate(286 92)">${coin(0, 0, '50', 34)}</g>`;
      out += `<text x="286" y="152" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">you pay</text>`;
      out += badge(286, 196, '?', PAL.yellow, 24);
      out += `<text x="286" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">change</text>`;
      return svg(out);
    },

    placevalue: () => {
      let out = '';
      for (let i = 0; i < 3; i++) {
        const x = 30 + i * 50;
        out += `<rect x="${x}" y="54" width="42" height="42" fill="${PAL.blue}" ${st(3)}/>`;
        for (let k = 1; k < 10; k++) {
          out += `<line x1="${x + k * 4.2}" y1="54" x2="${x + k * 4.2}" y2="96" stroke="${INK}" stroke-width=".8"/>`;
          out += `<line x1="${x}" y1="${54 + k * 4.2}" x2="${x + 42}" y2="${54 + k * 4.2}" stroke="${INK}" stroke-width=".8"/>`;
        }
      }
      out += `<text x="104" y="126" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">3 hundreds</text>`;
      for (let i = 0; i < 5; i++) {
        out += `<rect x="${186 + i * 14}" y="50" width="10" height="48" fill="${PAL.orange}" ${st(2.5)}/>`;
      }
      out += `<text x="218" y="126" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">5 tens</text>`;
      for (let i = 0; i < 7; i++) {
        const c = i % 4, r = Math.floor(i / 4);
        out += `<rect x="${292 + c * 20}" y="${56 + r * 22}" width="16" height="16" fill="${PAL.pink}" ${st(2.5)}/>`;
      }
      out += `<text x="330" y="126" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">7 ones</text>`;
      out += `<line x1="24" y1="146" x2="376" y2="146" stroke="#dee2e6" stroke-width="3"/>`;
      out += `<text x="200" y="192" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="26" font-weight="700" fill="${INK}">? ? ?</text>`;
      return svg(out);
    },

    lettersym: () => {
      const letters = ['A', 'F', 'P', 'R'];
      let out = '';
      letters.forEach((L, i) => {
        const x = 38 + i * 86;
        out += `<rect x="${x}" y="58" width="76" height="96" rx="14" fill="${[PAL.teal, PAL.orange, PAL.pink, PAL.blue][i]}" ${st(4)}/>
          <text x="${x + 38}" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="58" font-weight="700" fill="${INK}">${L}</text>`;
      });
      out += `<text x="200" y="196" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">which one folds in half perfectly?</text>`;
      return svg(out);
    },

    fractions: () => {
      let out = '';
      for (let i = 0; i < 10; i++) {
        out += `<rect x="${36 + i * 20}" y="50" width="20" height="46" fill="${i < 5 ? PAL.blue : '#fff'}" ${st(2)}/>`;
      }
      out += `<text x="136" y="122" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">1/2 of 10 = 5</text>`;
      for (let i = 0; i < 12; i++) {
        out += `<rect x="${36 + i * 17}" y="150" width="17" height="46" fill="${i < 4 ? PAL.pink : '#fff'}" ${st(2)}/>`;
      }
      out += `<text x="320" y="176" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">1/3 of 12 = 4</text>`;
      out += `<text x="200" y="34" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="#868e96">two chocolate bars</text>`;
      return svg(out);
    },

    minutes: () => {
      let out = clockFace(148, 112, 64, 2, 15, { label: '2:15' });
      out += `<path d="M192 60 A64 64 0 0 1 212 112" fill="none" stroke="${PAL.orange}" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round"/>`;
      out += badge(256, 58, '?', PAL.yellow, 20);
      out += `<text x="302" y="106" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">minutes</text>
        <text x="302" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">until 3:00</text>`;
      return svg(out);
    },

    doubling: () => {
      const nums = ['3', '6', '12', '24', '?'];
      let out = `<rect x="0" y="134" width="400" height="12" rx="6" fill="#ced4da" ${st(3)}/>`;
      nums.forEach((n, i) => {
        const x = 20 + i * 78;
        out += `<rect x="${x}" y="64" width="54" height="58" rx="12" fill="${i === 4 ? '#fff3bf' : '#e7f5ff'}" ${st(4)}/>
          <text x="${x + 27}" y="102" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="${INK}">${n}</text>
          <path d="M${x + 10} 122 L${x + 44} 122" ${st(3)}/>`;
      });
      for (let i = 0; i < 4; i++) {
        const x = 86 + i * 78;
        out += `<circle cx="${x}" cy="93" r="13" fill="${PAL.orange}" ${st(3)}/>
          <text x="${x}" y="97" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="11" font-weight="700" fill="${INK}">×2</text>`;
      }
      out += `<text x="200" y="196" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">the doubling machine</text>`;
      return svg(out);
    },

    pins: () => {
      let out = `<rect x="0" y="0" width="400" height="240" fill="#fff9f0"/>`;
      const photo = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" ${st(3)}/>
        <circle cx="${x + w / 2}" cy="${y + h / 2 - 4}" r="${w / 5}" fill="#fff" opacity=".6"/>
        <path d="M${x + w * 0.2} ${y + h - 8} L${x + w * 0.45} ${y + h * 0.55} L${x + w * 0.8} ${y + h - 8} Z" fill="#fff" opacity=".55"/>`;
      for (let i = 0; i < 3; i++) out += photo(60 + i * 80, 52, 80, 58, [PAL.teal, PAL.pink, PAL.blue][i]);
      const pin = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${PAL.red}" ${st(2.5)}/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff"/>`;
      for (let i = 0; i < 4; i++) { out += pin(60 + i * 80, 52) + pin(60 + i * 80, 110); }
      out += `<text x="200" y="146" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">3 photos · 8 pins</text>`;
      for (let i = 0; i < 7; i++) out += `<rect x="${28 + i * 50}" y="168" width="44" height="38" rx="5" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
      out += `<text x="200" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">7 photos · ? pins</text>`;
      return svg(out);
    },

    farm: () => {
      let out = `<rect x="0" y="0" width="400" height="240" fill="#e7f5ff"/><rect x="0" y="164" width="400" height="76" fill="#b2f2bb"/>`;
      out += sun(354, 36, 15);
      for (let i = 0; i < 6; i++) out += `<path d="M${20 + i * 70} 168 L${20 + i * 70} 132" ${st(3)}/>`;
      out += `<rect x="8" y="148" width="384" height="8" rx="4" fill="#e9c46a" ${st(2.5)}/>`;
      out += `<g transform="translate(200 92)">
        <rect x="-112" y="-44" width="224" height="88" rx="14" fill="#fff" ${st(4)}/>
        <text x="0" y="-10" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">20 animals</text>
        <text x="0" y="16" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${PAL.red}">56 legs</text>
        <g transform="translate(-86 8)">${rabbit(0, 0, 0.46)}</g>
        <g transform="translate(86 6)">${duck(0, 0, 0.56)}</g></g>`;
      out += `<text x="200" y="212" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">how many rabbits?</text>`;
      return svg(out);
    },

    riddle463: () => svg(`
      <g transform="translate(112 58)">
        <rect x="0" y="0" width="176" height="126" rx="18" fill="${PAL.purple}" ${st(4)}/>
        <path d="M52 -18 Q88 -58 124 -18" fill="none" ${st(6)}/>
        ${[0, 1, 2].map(i => `<rect x="${20 + i * 48}" y="34" width="38" height="56" rx="8" fill="#fff" ${st(3)}/>
          <text x="${39 + i * 48}" y="74" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="30" font-weight="700" fill="${INK}">${['4', '?', '?'][i]}</text>`).join('')}
      </g>
      <rect x="36" y="196" width="150" height="34" rx="17" fill="${PAL.cream}" ${st(3)}/>
      <text x="111" y="218" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">tens = 4 + 2</text>
      <rect x="214" y="196" width="150" height="34" rx="17" fill="#e7f5ff" ${st(3)}/>
      <text x="289" y="218" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">ones = half of tens</text>
      ${badge(324, 74, '?', PAL.yellow, 20)}
      ${star(48, 60, 14, PAL.yellow)}`),

    sum10: () => {
      let out = '';
      for (let i = 1; i <= 10; i++) {
        out += `<rect x="${70 + (i - 1) * 26}" y="${192 - i * 18}" width="26" height="18" fill="${i % 2 ? PAL.yellow : PAL.orange}" ${st(2.5)}/>
          <text x="${83 + (i - 1) * 26}" y="${205 - i * 18}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="${INK}">${i}</text>`;
      }
      out += `<line x1="60" y1="194" x2="340" y2="194" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      out += `<text x="200" y="34" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="18" font-weight="700" fill="${INK}">1 + 2 + 3 + … + 10 = ?</text>`;
      out += `<text x="200" y="226" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="#868e96">pair the outside numbers</text>`;
      return svg(out);
    },

    barchart: () => {
      const data = [['Mia', 7, PAL.pink], ['Leo', 4, PAL.blue], ['Sam', 6, PAL.teal], ['Ada', 5, PAL.orange]];
      let out = `<line x1="56" y1="192" x2="376" y2="192" stroke="${INK}" stroke-width="3"/>
        <line x1="56" y1="36" x2="56" y2="192" stroke="${INK}" stroke-width="3"/>`;
      for (let i = 1; i <= 7; i++) {
        const y = 192 - i * 20;
        out += `<line x1="56" y1="${y}" x2="376" y2="${y}" stroke="#dee2e6" stroke-width="1.5"/>
          <text x="46" y="${y + 4}" text-anchor="end" font-family="Fredoka, Nunito, sans-serif" font-size="11" fill="#868e96">${i}</text>`;
      }
      data.forEach(([name, v, c], i) => {
        const x = 80 + i * 74;
        out += `<rect x="${x}" y="${192 - v * 20}" width="46" height="${v * 20}" rx="6" fill="${c}" ${st(3)}/>
          <text x="${x + 23}" y="${186 - v * 20}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="${INK}">${v}</text>
          <text x="${x + 23}" y="214" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">${name}</text>`;
      });
      out += `<text x="200" y="28" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="#868e96">books read this month</text>`;
      return svg(out);
    },

    marbles: () => {
      let out = `<rect x="112" y="36" width="176" height="170" rx="24" fill="#e7f5ff" fill-opacity=".65" ${st(4)}/>
        <rect x="126" y="26" width="148" height="18" rx="9" fill="${PAL.purple}" ${st(3)}/>`;
      const colors = [];
      for (let i = 0; i < 27; i++) colors.push(i % 3 === 0 ? PAL.red : PAL.blue);
      colors.forEach((c, i) => {
        const col = i % 5, row = Math.floor(i / 5);
        const x = 138 + col * 26 + (row % 2 ? 13 : 0);
        const y = 74 + row * 24;
        out += `<circle cx="${x}" cy="${y}" r="11" fill="${c}" ${st(2)}/>
          <circle cx="${x - 3}" cy="${y - 4}" r="3" fill="#fff" opacity=".6"/>`;
      });
      out += pill(316, 90, '27 marbles', '#fff3bf', 104);
      out += pill(316, 136, '2/3 blue', '#d0ebff', 92);
      out += badge(316, 186, '?', PAL.yellow, 22);
      return svg(out);
    },

    calendar: () => {
      let out = `<rect x="62" y="30" width="276" height="188" rx="12" fill="#fff" ${st(4)}/>
        <rect x="62" y="30" width="276" height="38" rx="12" fill="${PAL.purple}" ${st(4)}/>
        <text x="200" y="56" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="20" font-weight="700" fill="#fff">MAY</text>`;
      const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      days.forEach((d, i) => {
        out += `<text x="${86 + i * 38}" y="88" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="12" font-weight="700" fill="#868e96">${d}</text>`;
      });
      for (let i = 1; i <= 31; i++) {
        const idx = i - 1;
        const col = idx % 7, row = Math.floor(idx / 7);
        const x = 86 + col * 38, y = 110 + row * 25;
        const first = i === 1;
        out += `${first ? `<circle cx="${x}" cy="${y - 4}" r="12" fill="${PAL.yellow}" ${st(2.5)}/>` : ''}
          <text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${INK}">${i}</text>`;
      }
      out += `<text x="200" y="232" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="${INK}">the 1st is a Monday</text>`;
      return svg(out);
    },

    lshape: () => {
      let out = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        if (r === 0 && c >= 2) continue;
        out += `<rect x="${124 + c * 40}" y="${44 + r * 40}" width="40" height="40" fill="${(r + c) % 2 ? '#d0ebff' : '#e7f5ff'}" ${st(2.5)}/>`;
      }
      out += `<path d="M124 44 L204 44 L204 84 L284 84 L284 164 L124 164 Z" fill="none" stroke="${PAL.purple}" stroke-width="4" stroke-linejoin="round" stroke-dasharray="9 6"/>`;
      out += `<text x="204" y="196" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${INK}">each square = 1 cm²</text>`;
      out += `<text x="204" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="16" font-weight="700" fill="${PAL.purple}">area = ?</text>`;
      return svg(out);
    },

    dadage: () => {
      let out = `<rect x="0" y="196" width="400" height="44" fill="#d0ebff"/>`;
      out += kid(110, 190, PAL.blue, 'Sam · 9', '#ffd8a8');
      out += `<g transform="translate(250 196) scale(1.32) translate(-250 -196)">${kid(250, 196, PAL.orange, 'Dad · 36', '#ffd8a8')}</g>`;
      out += `<g transform="translate(330 70)">
        <circle cx="0" cy="0" r="30" fill="${PAL.yellow}" ${st(4)}/>
        <text x="0" y="10" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="24" font-weight="700" fill="${INK}">2×</text></g>`;
      out += `<text x="200" y="34" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="17" font-weight="700" fill="${INK}">in how many years?</text>`;
      out += badge(200, 92, '?', PAL.cream, 22);
      out += `<text x="200" y="136" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="14" font-weight="700" fill="#868e96">Dad = 2 × Sam</text>`;
      return svg(out);
    },

    seq: () => {
      const nums = ['2', '5', '9', '14', '20', '?'];
      let out = `<line x1="20" y1="150" x2="380" y2="150" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>`;
      nums.forEach((n, i) => {
        const x = 40 + i * 64;
        out += `<rect x="${x - 24}" y="96" width="48" height="48" rx="10" fill="${i === 5 ? '#fff3bf' : [PAL.pink, PAL.yellow, PAL.teal, PAL.blue, PAL.purple][i]}" ${st(3)}/>
          <text x="${x}" y="128" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="21" font-weight="700" fill="${INK}">${n}</text>`;
        out += `<circle cx="${x - 6}" cy="156" r="5" fill="${INK}"/><circle cx="${x + 6}" cy="156" r="5" fill="${INK}"/>`;
        if (i < 5) {
          const gap = ['+3', '+4', '+5', '+6', '+7'][i];
          out += `<text x="${x + 32}" y="76" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="${PAL.red}">${gap}</text>`;
          out += `<path d="M${x + 4} 72 Q${x + 32} 44 ${x + 60} 72" fill="none" stroke="${PAL.red}" stroke-width="2.5"/>`;
        }
      });
      out += `<text x="200" y="208" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="15" font-weight="700" fill="#868e96">look at the gaps</text>`;
      return svg(out);
    }
  };

  window.SKETCHES_34 = Object.assign(window.SKETCHES_34 || {}, S);
})();
