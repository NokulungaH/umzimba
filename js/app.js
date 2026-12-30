/* Body map, filters, exercise list, details and saved exercises. */
(function () {
  const $ = (id) => document.getElementById(id);
  const MUSCLES = {
    chest: 'Chest', shoulders: 'Shoulders', biceps: 'Biceps', triceps: 'Triceps', forearms: 'Forearms',
    abs: 'Abs', obliques: 'Side abs', traps: 'Traps', back: 'Back and lats', lowerback: 'Lower back',
    glutes: 'Glutes', quads: 'Quads', hamstrings: 'Hamstrings', adductors: 'Inner thighs', calves: 'Calves'
  };
  const EQUIP = {
    dumbbell: 'Dumbbells', barbell: 'Barbell', kettlebell: 'Kettlebell', band: 'Resistance band',
    bench: 'Bench', bar: 'Pull-up bar', cable: 'Cable machine', machine: 'Leg machines'
  };
  const LEVELS = ['Any', 'Beginner', 'Intermediate', 'Advanced'];
  // names used in the body map file -> our muscles
  const SLUG = {
    chest: 'chest', deltoids: 'shoulders', biceps: 'biceps', triceps: 'triceps', forearm: 'forearms', abs: 'abs',
    obliques: 'obliques', trapezius: 'traps', 'upper-back': 'back', 'lower-back': 'lowerback', gluteal: 'glutes',
    quadriceps: 'quads', hamstring: 'hamstrings', adductors: 'adductors', calves: 'calves'
  };
  const EX = window.EXERCISES, byId = Object.fromEntries(EX.map((e) => [e.id, e]));
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- state ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('umzimba.' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('umzimba.' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  // equip: null = any equipment; [] = body weight only; otherwise what the visitor has
  const state = { muscle: null, equip: store.get('equip', null), level: 0, saved: false, open: null, body: store.get('body', 'female') };
  let saved = store.get('saved', []).filter((id) => byId[id]);
  let pushed = false;

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    state.muscle = MUSCLES[p.get('muscle')] ? p.get('muscle') : null;
    if (p.has('have')) {
      const v = p.get('have');
      state.equip = v === 'any' ? null : v.split(',').filter((k) => EQUIP[k]);
    }
    state.level = [1, 2, 3].includes(+p.get('level')) ? +p.get('level') : 0;
    state.saved = p.get('saved') === '1';
    state.open = byId[p.get('exercise')] ? p.get('exercise') : null;
  }
  function hash() {
    const p = [];
    if (state.muscle) p.push('muscle=' + state.muscle);
    if (state.equip) p.push('have=' + (state.equip.join(',') || 'bodyweight'));
    if (state.level) p.push('level=' + state.level);
    if (state.saved) p.push('saved=1');
    if (state.open) p.push('exercise=' + state.open);
    return p.length ? '#' + p.join('&') : location.pathname + location.search;
  }
  const writeHash = () => history.replaceState(null, '', hash());

  /* ---------- body map ---------- */
  // Reshapes the open-source outlines: fuller hips, thighs and bust for the woman, a broader man.
  // Each bump is [height from the top (0 to 1), spread, how much wider].
  const SHAPE = {
    female: [[0.515, 0.075, 0.24], [0.62, 0.07, 0.13], [0.27, 0.035, 0.05], [0.4, 0.035, -0.04], [0.78, 0.05, 0.1]],
    male: [[0.24, 0.07, 0.06], [0.55, 0.09, 0.09], [0.78, 0.05, 0.08]]
  };
  const shaped = {};
  function reshape(key, svg) {
    if (shaped[key]) return shaped[key];
    const b = svg.firstChild.getBBox(), c = b.x + b.width / 2, W = b.width * 0.2;
    const out = {};
    svg.querySelectorAll('path').forEach((p) => {
      const slug = p.parentNode.dataset.slug, len = p.getTotalLength(), steps = Math.max(10, Math.min(90, Math.round(len / 9)));
      let d = '';
      for (let i = 0; i < steps; i++) {
        const q = p.getPointAtLength(len * i / steps), y = (q.y - b.y) / b.height, off = q.x - c;
        const amp = SHAPE[state.body].reduce((s, [at, w, k]) => s + k * Math.exp(-(((y - at) / w) ** 2)), 0);
        const x = q.x + Math.sign(off) * amp * Math.min(Math.abs(off), W);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + q.y.toFixed(1);
      }
      (out[slug] = out[slug] || []).push(d + 'Z');
    });
    return (shaped[key] = out);
  }
  function drawMaps() {
    Figure.setBody(state.body);
    ['Front', 'Back'].forEach((side) => {
      const key = state.body + side, box = $('map-' + side.toLowerCase());
      const draw = (paths) => { box.innerHTML = '<svg><g>' + Object.entries(paths).map(([slug, list]) =>
        `<g data-slug="${slug}" class="${SLUG[slug] ? 'muscle' : slug === 'hair' ? 'map-hair' : 'plain'}"${SLUG[slug] ? ` data-muscle="${SLUG[slug]}"` : ''}>${list.map((d) => `<path d="${d}"/>`).join('')}</g>`).join('') + '</g></svg>'; return box.firstChild; };
      let svg = draw(window.BODY_PATHS[key]);
      svg = draw(reshape(key, svg));
      if (state.body === 'female') addAfro(svg, side);
      const b = svg.firstChild.getBBox();
      svg.setAttribute('viewBox', `${b.x - 6} ${b.y - 6} ${b.width + 12} ${b.height + 12}`);
    });
    document.querySelectorAll('[data-body]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.body === state.body));
    paintMap();
  }
  // The original outline has long straight hair; ours has a natural afro.
  function addAfro(svg, side) {
    const old = svg.querySelector('[data-slug=hair]'), neck = svg.querySelector('[data-slug=neck]').getBBox();
    const cx = neck.x + neck.width / 2;
    old.innerHTML = '';
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'map-hair');
    g.innerHTML = `<ellipse cx="${cx}" cy="122" rx="110" ry="106"/>` + (side === 'Front' ? `<ellipse class="plain" cx="${cx}" cy="164" rx="70" ry="80"/>` : '');
    if (side === 'Front') svg.firstChild.prepend(g); else svg.firstChild.append(g);
  }
  function paintMap(hover) {
    document.querySelectorAll('#maps .muscle').forEach((g) => {
      g.classList.toggle('on', g.dataset.muscle === state.muscle);
      g.classList.toggle('hover', g.dataset.muscle === hover);
    });
    $('map-label').textContent = MUSCLES[hover || state.muscle] || 'No muscle chosen';
  }

  /* ---------- finding exercises ---------- */
  const canDo = (e) => !state.equip || e.needs.every((n) => n.split('|').some((k) => state.equip.includes(k)));
  const fits = (e) => canDo(e) && (!state.level || e.level === state.level) && (!state.saved || saved.includes(e.id));
  const needText = (e) => e.needs.length ? e.needs.map((n) => n.split('|').map((k) => EQUIP[k]).join(' or ')).join(' + ') : 'Body weight';

  const card = (e) => `<li><a class="card" href="#exercise=${e.id}" data-open="${e.id}">
    <span class="card-pic">${Figure.still(e)}</span>
    <span class="card-name">${e.name}</span>
    <span class="card-meta">${LEVELS[e.level]}, ${needText(e).toLowerCase()}</span></a></li>`;
  const grid = (list) => `<ul class="grid">${list.map(card).join('')}</ul>`;

  function joinWords(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

  function render() {
    const m = state.muscle, name = MUSCLES[m];
    const list = EX.filter(fits).sort((a, b) => a.level - b.level);
    const main = m ? list.filter((e) => e.primary.includes(m)) : list;
    const also = m ? list.filter((e) => e.secondary.includes(m)) : [];
    $('results-title').textContent = (state.saved ? 'Saved' : m ? '' : 'All') + (state.saved ? (m ? ': ' + name : ' exercises') : m ? name : ' exercises');
    const gear = !state.equip ? '' : state.equip.length ? ' you can do with ' + joinWords(state.equip.map((k) => EQUIP[k].toLowerCase())) + ', or body weight' : ' using only your body weight';
    const total = main.length + also.length;
    $('results-note').textContent = total ? `${total} ${total === 1 ? 'exercise' : 'exercises'}${gear}.` : '';
    let html = main.length ? grid(main) : '';
    if (also.length) html += `<h3 class="also">Also works your ${name.toLowerCase()}</h3>` + grid(also);
    if (!total) {
      html = `<div class="empty"><p>${state.saved && !saved.length ? 'You have not saved any exercises yet. Open an exercise and press Save to keep it here.' : 'Nothing matches those choices.'}</p>
        <button type="button" class="btn" data-fix>${state.saved ? 'Show all exercises' : state.level ? 'Show every level' : 'Show all equipment'}</button></div>`;
    }
    $('list').innerHTML = html;
    $('reset').hidden = !(m || state.equip || state.level || state.saved);

    document.querySelectorAll('#muscles button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.muscle === m));
    document.querySelectorAll('#equip button').forEach((b) => {
      const k = b.dataset.equip;
      b.setAttribute('aria-pressed', k === 'any' ? !state.equip : k === 'none' ? !!state.equip && !state.equip.length : !!state.equip && state.equip.includes(k));
    });
    document.querySelectorAll('#level button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.level === state.level));
    $('saved-btn').setAttribute('aria-pressed', state.saved);
    $('saved-count').textContent = saved.length;
    paintMap();
  }
  function update() { store.set('equip', state.equip); render(); writeHash(); }

  function pickMuscle(m) {
    state.muscle = state.muscle === m ? null : m;
    update();
    // On phones the list sits below the map, so bring it into view.
    if (state.muscle && window.matchMedia('(max-width: 899px)').matches) {
      $('results').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
    }
  }

  /* ---------- details ---------- */
  const dlg = $('detail');
  let player = null;
  function paintSave() {
    const on = saved.includes(state.open);
    $('d-save').setAttribute('aria-pressed', on);
    $('d-save').textContent = on ? 'Saved' : 'Save';
  }
  function showDetail() {
    const e = byId[state.open];
    if (player) { player.stop(); player = null; }
    if (!e) { if (dlg.open) dlg.close(); return; }
    $('d-name').textContent = e.name;
    $('d-meta').textContent = `${LEVELS[e.level]}. ${needText(e)}.${e.anim.hold ? ' Hold the finish position.' : ''}`;
    const names = (l) => l.map((k) => MUSCLES[k]).join(', ');
    $('d-muscles').innerHTML = `<div><dt class="k1">Main</dt><dd>${names(e.primary)}</dd></div>` + (e.secondary.length ? `<div><dt class="k2">Helping</dt><dd>${names(e.secondary)}</dd></div>` : '');
    $('d-steps').innerHTML = e.steps.map((s) => `<li>${s}</li>`).join('');
    $('d-tip').textContent = e.tip;
    paintSave();
    player = Figure.player($('d-fig'), e, (mode) => {
      document.querySelectorAll('[data-show]').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.show === mode);
        if (b.dataset.show === 'play') b.textContent = mode === 'play' ? 'Pause' : 'Play';
      });
    });
    if (calm.matches) player.show(1); else player.play();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    $('d-name').focus({ preventScroll: true });
  }
  function focusCard(id) {
    const link = id && document.querySelector(`[data-open="${id}"]`);
    if (link) link.focus({ preventScroll: true });
  }
  function closeDetail() {
    if (!state.open) return;
    if (pushed) { history.back(); return; } // popstate below does the closing
    const id = state.open;
    state.open = null; writeHash(); showDetail(); focusCard(id);
  }

  /* ---------- controls ---------- */
  const button = (attr, value, text) => `<button type="button" data-${attr}="${value}">${text}</button>`;
  $('muscles').innerHTML = Object.entries(MUSCLES).map(([k, v]) => button('muscle', k, v)).join('');
  $('equip').innerHTML = button('equip', 'any', 'Anything') + button('equip', 'none', 'Body weight only') + Object.entries(EQUIP).map(([k, v]) => button('equip', k, v)).join('');
  $('level').innerHTML = LEVELS.map((v, i) => button('level', i, v)).join('');

  $('muscles').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pickMuscle(b.dataset.muscle); });
  $('maps').addEventListener('click', (e) => { const g = e.target.closest('.muscle'); if (g) pickMuscle(g.dataset.muscle); });
  $('maps').addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const g = e.target.closest('.muscle'); paintMap(g && g.dataset.muscle); });
  $('maps').addEventListener('pointerleave', () => paintMap());
  document.querySelectorAll('[data-body]').forEach((b) => b.addEventListener('click', () => { state.body = b.dataset.body; store.set('body', state.body); drawMaps(); render(); }));
  $('equip').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.equip;
    if (k === 'any') state.equip = null;
    else if (k === 'none') state.equip = [];
    else {
      const have = state.equip || [];
      state.equip = have.includes(k) ? have.filter((x) => x !== k) : [...have, k];
    }
    update();
  });
  $('level').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { state.level = +b.dataset.level; update(); } });
  $('saved-btn').addEventListener('click', () => { state.saved = !state.saved; if (state.saved) { state.muscle = null; state.equip = null; state.level = 0; } update(); if (state.saved) $('results').scrollIntoView(); });
  $('reset').addEventListener('click', () => { Object.assign(state, { muscle: null, equip: null, level: 0, saved: false }); update(); $('results').focus({ preventScroll: true }); });
  $('list').addEventListener('click', (e) => {
    if (e.target.closest('[data-fix]')) {
      if (state.saved) { state.saved = false; state.muscle = null; } else if (state.level) state.level = 0; else state.equip = null;
      update(); $('results').focus({ preventScroll: true }); return;
    }
    const a = e.target.closest('[data-open]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    state.open = a.dataset.open; pushed = true;
    history.pushState(null, '', hash());
    showDetail();
  });

  $('d-close').addEventListener('click', closeDetail);
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeDetail(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) closeDetail(); });
  $('d-save').addEventListener('click', () => {
    const id = state.open;
    saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    store.set('saved', saved); paintSave(); render();
  });
  document.querySelectorAll('[data-show]').forEach((b) => b.addEventListener('click', () => {
    if (!player) return;
    if (b.dataset.show === 'play') { if (player.playing) player.pause(); else player.play(); }
    else player.show(b.dataset.show === 'end' ? 1 : 0);
  }));
  window.addEventListener('popstate', () => {
    const was = state.open;
    pushed = false; readHash(); render(); showDetail();
    if (!state.open) focusCard(was);
  });

  readHash(); drawMaps(); render(); showDetail();
})();
