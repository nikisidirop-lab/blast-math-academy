/* BLAST Math Academy — quiz engine */
(function () {
  'use strict';

  const BANDS = {
    12: {
      title: 'Grades 1 & 2',
      sub: 'Three missions of ten puzzles, plus a Super Challenge. Take your time and have fun!',
      problems: () => window.PROBLEMS_12,
      sketches: () => window.SKETCHES_12
    },
    34: {
      title: 'Grades 3 & 4',
      sub: 'Three missions of ten puzzles, plus a Super Challenge. Clever thinking wins the day!',
      problems: () => window.PROBLEMS_34,
      sketches: () => window.SKETCHES_34
    }
  };

  const TIERS = {
    3: { name: 'Warm-Up', points: 3, tint: '#b2f2bb', desc: 'Gentle puzzles to find your feet.' },
    4: { name: 'Explorer', points: 4, tint: '#a5d8ff', desc: 'A little trickier — read carefully.' },
    5: { name: 'Champion', points: 5, tint: '#d0bfff', desc: 'Real brain-benders. You can do it!' },
    super: { name: 'Super Challenge', points: 10, tint: '#ffd8a8', desc: 'One giant puzzle. It is worth 10 points!' }
  };
  const ORDER = [3, 4, 5, 'super'];
  const LETTERS = 'ABCDE';

  const ICONS = {
    3: '<svg viewBox="0 0 32 32"><path d="M16 3l3.6 8.4 9.1.8-6.9 6 2.1 8.9L16 22.5 8.1 27l2.1-8.9-6.9-6 9.1-.8z" fill="#fff" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    4: '<svg viewBox="0 0 32 32"><path d="M16 4c5 0 8 4 8 9v7l4 6H4l4-6v-7c0-5 3-9 8-9z" fill="#fff" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16" cy="13" r="3.4" fill="#4dabf7" stroke="#2b2350" stroke-width="2"/><path d="M11 26l-2 4M21 26l2 4" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/></svg>',
    5: '<svg viewBox="0 0 32 32"><path d="M10 4h12v5a6 6 0 0 1-12 0z" fill="#ffd43b" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/><path d="M10 5H5v3a4 4 0 0 0 5 4M22 5h5v3a4 4 0 0 1-5 4" fill="none" stroke="#2b2350" stroke-width="2.4" stroke-linecap="round"/><path d="M14 15h4v6h-4z" fill="#ffd43b" stroke="#2b2350" stroke-width="2.2"/><path d="M9 21h14l-2 8H11z" fill="#ffa94d" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    super: '<svg viewBox="0 0 32 32"><path d="M16 3c6 4 8 10 8 15v5l-8 5-8-5v-5c0-5 2-11 8-15z" fill="#fff" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16" cy="13" r="4" fill="#4dabf7" stroke="#2b2350" stroke-width="2"/><path d="M11 24l-2 5 4-2M21 24l2 5-4-2" fill="#ffa94d" stroke="#2b2350" stroke-width="2" stroke-linejoin="round"/><path d="M13 28h6l-3 3z" fill="#ff6b6b" stroke="#2b2350" stroke-width="2" stroke-linejoin="round"/></svg>'
  };

  const STAR_PATH = 'M32 4l7.6 17.6 19.1 1.7-14.5 12.6 4.4 18.7L32 44.4 15.4 54.6l4.4-18.7L5.3 23.3l19.1-1.7z';

  const STORE_KEY = 'blastmath.v1';

  const $ = (id) => document.getElementById(id);
  const el = {
    home: $('screen-home'), levels: $('screen-levels'), quiz: $('screen-quiz'), results: $('screen-results'),
    levelGrid: $('levelGrid'), levelsTitle: $('levelsTitle'), levelsSub: $('levelsSub'),
    qCard: document.querySelector('#screen-quiz .q-card'),
    qTier: $('qTier'), qCount: $('qCount'), qSketch: $('qSketch'), qPrompt: $('qPrompt'), qChoices: $('qChoices'),
    qHint: $('qHint'), hintBtn: $('hintBtn'), feedback: $('feedback'), nextBtn: $('nextBtn'),
    progressFill: $('progressFill'), progressBar: $('progressBar'), scoreNow: $('scoreNow'), scorePill: document.querySelector('.score-pill'),
    streak: $('streak'), resultStars: $('resultStars'), resultTitle: $('resultTitle'), resultScore: $('resultScore'),
    resultMsg: $('resultMsg'), resultTrack: $('resultTrack'), retryBtn: $('retryBtn'), confetti: $('confetti'),
    soundBtn: $('soundBtn')
  };

  let state = null;

  /* ── storage ─────────────────────────────── */
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* private mode */ }
  }
  function starsFor(correct, total) {
    const r = correct / total;
    return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0;
  }

  /* ── sound ───────────────────────────────── */
  let ac = null;
  let soundOn = localStorage.getItem('blastmath.sound') !== 'off';
  el.soundBtn.setAttribute('aria-pressed', String(soundOn));

  function beep(freqs, dur) {
    if (!soundOn) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      freqs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'triangle';
        o.frequency.value = f;
        const t = ac.currentTime + i * dur * 0.75;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
    } catch (e) { /* audio unavailable */ }
  }

  el.soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    localStorage.setItem('blastmath.sound', soundOn ? 'on' : 'off');
    el.soundBtn.setAttribute('aria-pressed', String(soundOn));
    el.soundBtn.querySelector('span').textContent = soundOn ? '🔊' : '🔇';
    if (soundOn) beep([660, 880], 0.1);
  });

  /* ── screens ─────────────────────────────── */
  function show(name) {
    [['home', el.home], ['levels', el.levels], ['quiz', el.quiz], ['results', el.results]]
      .forEach(([key, node]) => { node.hidden = key !== name; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── home / levels ───────────────────────── */
  document.querySelectorAll('.band-card').forEach((card) => {
    card.addEventListener('click', () => openBand(card.dataset.band));
  });

  function openBand(band) {
    state = { band, tier: null };
    const b = BANDS[band];
    el.levelsTitle.textContent = b.title;
    el.levelsSub.textContent = b.sub;
    renderLevels();
    show('levels');
  }

  function renderLevels() {
    const store = loadStore();
    el.levelGrid.innerHTML = '';
    ORDER.forEach((tier) => {
      const t = TIERS[tier];
      const rec = store[state.band + ':' + tier];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'level-card' + (tier === 'super' ? ' level-super' : '');
      card.style.setProperty('--tint', t.tint);
      card.innerHTML = `
        <div class="level-top">
          <span class="level-art">${ICONS[tier]}</span>
          <span class="level-pts">${t.points} points</span>
          <span class="level-dots" aria-hidden="true">${[0, 1, 2].map((i) => `<i class="${rec && rec.stars > i ? 'on' : ''}"></i>`).join('')}</span>
        </div>
        <span class="level-name">${t.name}</span>
        <p class="level-desc">${t.desc}</p>
        <div class="level-foot">
          <span class="level-best">${rec ? `Best: ${rec.best} pts` : 'New mission'}</span>
          <span class="level-play">${rec ? 'Play again' : 'Start'} →</span>
        </div>`;
      card.addEventListener('click', () => startQuiz(state.band, tier));
      el.levelGrid.appendChild(card);
    });
  }

  /* ── quiz ────────────────────────────────── */
  function startQuiz(band, tier) {
    const list = BANDS[band].problems()[tier];
    state = { band, tier, points: TIERS[tier].points, list, index: 0, correct: 0, score: 0, answered: false, streak: 0, log: [] };
    el.qTier.style.setProperty('--tier', TIERS[tier].tint);
    el.scoreNow.textContent = '0';
    renderQuestion();
    show('quiz');
  }

  function renderQuestion() {
    const { list, index, tier } = state;
    const p = list[index];
    state.answered = false;

    el.qTier.textContent = state.points + ' points · ' + TIERS[tier].name;
    el.qCount.textContent = `Question ${index + 1} of ${list.length}`;
    el.qPrompt.textContent = p.prompt;

    const draw = BANDS[state.band].sketches()[p.sketch];
    el.qSketch.innerHTML = draw ? draw() : '';

    el.qChoices.innerHTML = '';
    p.choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice';
      btn.dataset.index = i;
      btn.innerHTML = `<span class="key" aria-hidden="true">${LETTERS[i]}</span><span>${choice}</span>`;
      btn.addEventListener('click', () => answer(i));
      el.qChoices.appendChild(btn);
    });

    el.qHint.hidden = true;
    el.qHint.textContent = p.hint || '';
    el.hintBtn.hidden = !p.hint;
    el.hintBtn.disabled = false;
    el.feedback.hidden = true;
    el.feedback.className = 'feedback';
    el.feedback.innerHTML = '';
    el.nextBtn.hidden = true;
    el.streak.hidden = state.streak < 2;

    el.progressBar.setAttribute('aria-valuenow', String(index));
    el.progressFill.style.width = (index / list.length) * 100 + '%';
    el.qCard.style.setProperty('--tier', TIERS[tier].tint);
  }

  function answer(choiceIndex) {
    if (state.answered) return;
    state.answered = true;
    const p = state.list[state.index];
    const right = choiceIndex === p.answer;
    const buttons = [...el.qChoices.querySelectorAll('.choice')];

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === p.answer) b.classList.add('correct');
      else if (i === choiceIndex) b.classList.add('wrong');
      else b.classList.add('dim');
    });

    if (right) {
      state.correct += 1;
      state.score += state.points;
      state.streak += 1;
      beep([660, 880, 1180], 0.11);
      el.scoreNow.textContent = state.score;
      el.scorePill.classList.remove('bump');
      void el.scorePill.offsetWidth;
      el.scorePill.classList.add('bump');
      el.feedback.className = 'feedback good';
      el.feedback.innerHTML = `<h3>✅ Yes! +${state.points} points</h3><p>${p.why}</p>`;
    } else {
      state.streak = 0;
      beep([320, 240], 0.16);
      el.feedback.className = 'feedback bad';
      el.feedback.innerHTML = `<h3>💡 Not quite — the answer is ${LETTERS[p.answer]}) ${p.choices[p.answer]}</h3><p>${p.why}</p>`;
    }

    state.log.push(right);
    el.feedback.hidden = false;
    el.streak.hidden = state.streak < 2;
    el.streak.textContent = `🔥 ${state.streak} in a row!`;
    el.hintBtn.disabled = true;
    el.nextBtn.hidden = false;
    el.nextBtn.innerHTML = state.index === state.list.length - 1
      ? 'See my results <span aria-hidden="true">🏁</span>'
      : 'Next <span aria-hidden="true">→</span>';

    el.progressBar.setAttribute('aria-valuenow', String(state.index + 1));
    el.progressFill.style.width = ((state.index + 1) / state.list.length) * 100 + '%';
  }

  function next() {
    if (!state.answered) return;
    if (state.index === state.list.length - 1) return finish();
    state.index += 1;
    renderQuestion();
  }

  el.nextBtn.addEventListener('click', next);
  el.hintBtn.addEventListener('click', () => {
    el.qHint.hidden = false;
    el.hintBtn.disabled = true;
  });

  /* ── results ─────────────────────────────── */
  function finish() {
    const total = state.list.length;
    const stars = starsFor(state.correct, total);
    const maxScore = state.points * total;

    const store = loadStore();
    const key = state.band + ':' + state.tier;
    const prev = store[key] || { best: 0, stars: 0 };
    store[key] = { best: Math.max(prev.best, state.score), stars: Math.max(prev.stars, stars) };
    saveStore(store);

    const ratio = state.correct / total;
    const messages = [
      [1, 'Perfect blast!', 'Every single one. You are a maths superstar! 🚀'],
      [0.8, 'Brilliant!', 'So close to perfect — that was champion thinking.'],
      [0.6, 'Great work!', 'Strong mission. Try the next level for a bigger challenge.'],
      [0.3, 'Good start!', 'Every puzzle you try makes you sharper. Go again!'],
      [0, 'Keep exploring!', 'Tricky ones are the best teachers. Read the picture carefully and try once more.']
    ];
    const [, title, msg] = messages.find(([min]) => ratio >= min);

    el.resultStars.innerHTML = [0, 1, 2].map((i) =>
      `<svg viewBox="0 0 64 64" class="${i < stars ? 'on' : 'off'}"><path d="${STAR_PATH}" fill="#ffd43b" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/></svg>`
    ).join('');

    el.resultTitle.textContent = title;
    el.resultScore.innerHTML = `${state.score}<small> / ${maxScore} points</small>`;
    el.resultMsg.textContent = `${msg} You got ${state.correct} of ${total} right.`;
    el.resultTrack.innerHTML = state.log
      .map((ok, i) => `<i class="${ok ? 'ok' : 'no'}" title="${ok ? 'Correct' : 'Try again'}">${ok ? '✓' : '✗'}</i>`)
      .join('');

    show('results');
    if (ratio >= 0.6) confetti(stars === 3 ? 90 : 55);
    beep(stars ? [523, 659, 784, 1046] : [392, 330], 0.13);
  }

  el.retryBtn.addEventListener('click', () => startQuiz(state.band, state.tier));

  /* ── confetti ────────────────────────────── */
  const COLORS = ['#ffd43b', '#ff6b6b', '#38d9a9', '#4dabf7', '#f783ac', '#ffa94d', '#b197fc'];
  function confetti(count) {
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = COLORS[i % COLORS.length];
      piece.style.setProperty('--dx', (Math.random() * 160 - 80).toFixed(0) + 'px');
      piece.style.setProperty('--rot', (Math.random() * 900 - 200).toFixed(0) + 'deg');
      piece.style.animationDuration = (2.4 + Math.random() * 1.8).toFixed(2) + 's';
      piece.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
      if (i % 3 === 0) piece.style.borderRadius = '50%';
      el.confetti.appendChild(piece);
      setTimeout(() => piece.remove(), 5200);
    }
  }

  /* ── navigation ──────────────────────────── */
  document.querySelectorAll('[data-go]').forEach((b) => {
    b.addEventListener('click', () => {
      const dest = b.dataset.go;
      if (dest === 'levels' && state && state.band) { renderLevels(); show('levels'); }
      else show(dest);
    });
  });
  $('brandLink').addEventListener('click', (e) => { e.preventDefault(); show('home'); });

  document.addEventListener('keydown', (e) => {
    if (el.quiz.hidden) return;
    if (e.key >= '1' && e.key <= '5' && !state.answered) {
      const btn = el.qChoices.querySelectorAll('.choice')[+e.key - 1];
      if (btn) btn.click();
    } else if ((e.key === 'Enter' || e.key === ' ') && state.answered && !el.nextBtn.hidden) {
      e.preventDefault();
      next();
    }
  });

  /* ── start ───────────────────────────────── */
  el.feedback.setAttribute('aria-live', 'polite');
  show('home');
})();
