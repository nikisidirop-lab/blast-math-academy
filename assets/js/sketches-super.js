/* BLAST Math Academy — sketches for the two Super Challenges. */
(function () {
  const B = window.SKETCH_BASE;
  const { INK, PAL, st, svg, cloud } = B;
  const F = 'Fredoka, Nunito, sans-serif';
  const txt = (x, y, s, size, fill, anchor) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" font-family="${F}" font-size="${size}" font-weight="700" fill="${fill || INK}">${s}</text>`;

  /* Dots on the visible half of each cap: 3, 4, 2 and 5. */
  const CAPS = [
    { x: 58, dots: [[-17, -8], [17, -8], [0, -24]] },
    { x: 155, dots: [[-15, -8], [15, -8], [0, -22], [0, -36]] },
    { x: 252, dots: [[-13, -10], [16, -20]] },
    { x: 349, dots: [[-20, -8], [-5, -16], [13, -7], [21, -23], [1, -34]] }
  ];

  const S = {
    /* Super Challenge, Grades 1 & 2 — the mushroom shelter. */
    mushrooms: () => {
      let out = `<rect x="0" y="0" width="400" height="240" fill="#eaf6ff"/>`;
      out += `<rect x="0" y="182" width="400" height="58" fill="#b2f2bb"/>`;
      out += `<path d="M0 182 H400" fill="none" ${st(3)}/>`;
      out += cloud(34, 22, 0.6);
      out += `<path d="M22 44 l-3 7 M38 46 l-3 7 M54 44 l-3 7" fill="none" ${st(2.4)} stroke="${PAL.blue}"/>`;

      CAPS.forEach((c) => {
        out += `<rect x="${c.x - 12}" y="96" width="24" height="88" rx="11" fill="#fff3bf" ${st(3.5)}/>`;
        out += `<path d="M${c.x - 47} 100 A47 44 0 0 1 ${c.x + 47} 100 Z" fill="#e8595f" ${st(3.5)}/>`;
        out += `<path d="M${c.x - 30} 70 q15 -9 31 -3" fill="none" stroke="#ffb3b8" stroke-width="5" stroke-linecap="round"/>`;
        out += `<path d="M${c.x - 14} 108 q14 8 28 0" fill="none" ${st(2.4)}/>`;
        c.dots.forEach(([dx, dy]) => {
          out += `<circle cx="${c.x + dx}" cy="${100 + dy}" r="5.4" fill="#fff" stroke="#c92a2a" stroke-width="1.4"/>`;
        });
      });

      [[26, 196], [128, 200], [232, 196], [334, 200]].forEach(([x, y]) => {
        out += `<path d="M${x} ${y} q2 -10 -3 -14 M${x} ${y} q0 -12 6 -15 M${x} ${y} q6 -8 12 -8" fill="none" ${st(2.4)} stroke="${PAL.green}"/>`;
      });

      out += `<rect x="18" y="202" width="364" height="30" rx="15" fill="#fff" ${st(2.5)}/>`;
      out += txt(200, 222, 'each cap shows one side · the other side is the same', 13.5, INK);
      return svg(out);
    },

    /* Super Challenge, Grades 3 & 4 — Emil and the pegs. */
    pegs: () => {
      const peg = (x, y) => `<rect x="${x - 4}" y="${y - 16}" width="8" height="22" rx="4" fill="${INK}"/>`;
      const towel = (x1, x2, y, fill) => {
        const w = x2 - x1;
        return `<path d="M${x1} ${y + 7} q0 -5 5 -5 h${w - 10} q5 0 5 5 v22
          c-${w * 0.17} 6 -${w * 0.33} 6 -${w / 2} 0
          c-${w * 0.17} -6 -${w * 0.33} -6 -${w / 2} 0 Z" fill="${fill}" ${st(3)}/>`;
      };

      let out = `<rect x="0" y="0" width="400" height="240" fill="#f7fbff"/>`;

      /* figure 1 — a separate pair of pegs for every towel */
      out += txt(200, 42, 'figure 1 · each towel has its own 2 pegs', 14, INK);
      out += `<path d="M86 70 H310" fill="none" ${st(3)}/>`;
      [[104, 146, PAL.blue], [154, 196, PAL.yellow], [204, 246, PAL.pink], [254, 296, PAL.teal]]
        .forEach(([a, b, col]) => {
          out += towel(a, b, 70, col);
          out += peg(a, 70) + peg(b, 70);
        });
      out += txt(52, 88, '8 pegs', 14, PAL.purple);

      /* figure 2 — neighbours share a peg */
      out += txt(200, 130, 'figure 2 · neighbours share one peg', 14, INK);
      out += `<path d="M80 158 H320" fill="none" ${st(3)}/>`;
      const pegs2 = [95, 137, 179, 221, 263, 305];
      [[95, 137, PAL.orange], [137, 179, PAL.purple], [179, 221, PAL.cyan], [221, 263, PAL.coral], [263, 305, PAL.indigo]]
        .forEach(([a, b, col]) => { out += towel(a, b, 158, col); });
      pegs2.forEach((x) => { out += peg(x, 158); });
      out += txt(52, 176, '6 pegs', 14, PAL.purple);

      out += `<rect x="88" y="202" width="224" height="30" rx="15" fill="${PAL.cream}" ${st(2.5)}/>`;
      out += txt(200, 222, '35 towels hung · 58 pegs used', 15, INK);
      return svg(out);
    }
  };

  window.SKETCHES_12 = Object.assign(window.SKETCHES_12 || {}, { mushrooms: S.mushrooms });
  window.SKETCHES_34 = Object.assign(window.SKETCHES_34 || {}, { pegs: S.pegs });
})();
