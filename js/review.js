/* The trainer review form: one card per exercise, answers kept on the device. */
(function () {
  const $ = (id) => document.getElementById(id), KEY = 'umzimba.review', EX = window.EXERCISES;
  const LEVELS = ['', 'Beginner', 'Intermediate', 'Advanced'];
  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* private mode */ }
  data.items = data.items || {};
  Figure.setBody('female');
  $('items').innerHTML = EX.map((e, i) => `<section class="item" data-id="${e.id}">
    <div>${Figure.still(e)}</div>
    <div><h2>${i + 1}. ${e.name}</h2><p>${LEVELS[e.level]}. ${e.needs.length ? 'Needs: ' + e.needs.join(', ').replace(/\|/g, ' or ') : 'Body weight'}</p>
      <ol>${e.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      <p><strong>Watch out for:</strong> ${e.tip}</p>
      <fieldset><legend>Is this correct and safe?</legend>
        <label><input type="radio" name="r-${e.id}" value="ok"> Yes</label>
        <label><input type="radio" name="r-${e.id}" value="change"> Change it</label>
        <label><input type="radio" name="r-${e.id}" value="remove"> Remove it</label></fieldset>
      <label>What should change?<textarea rows="2"></textarea></label></div></section>`).join('');

  const items = [...document.querySelectorAll('.item')];
  items.forEach((el) => {
    const d = data.items[el.dataset.id];
    if (!d) return;
    const r = el.querySelector(`input[value="${d.a}"]`);
    if (r) r.checked = true;
    el.querySelector('textarea').value = d.n || '';
  });
  $('who').value = data.who || '';
  $('qual').value = data.qual || '';

  function update() {
    data = { who: $('who').value, qual: $('qual').value, items: {} };
    items.forEach((el) => {
      const r = el.querySelector('input:checked'), n = el.querySelector('textarea').value.trim();
      if (r || n) data.items[el.dataset.id] = { a: r ? r.value : '', n };
    });
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ }
    const all = Object.values(data.items), done = all.filter((d) => d.a).length;
    $('count').textContent = `${done} of ${EX.length} checked`;
    const line = (a) => EX.filter((e) => data.items[e.id] && data.items[e.id].a === a).map((e) => e.name + (data.items[e.id].n ? ': ' + data.items[e.id].n : ''));
    const open = EX.filter((e) => !data.items[e.id] || !data.items[e.id].a).map((e) => e.name + (data.items[e.id] ? ': ' + data.items[e.id].n : ''));
    $('out').value = [`Umzimba review by ${data.who || '(name)'}, ${data.qual || '(qualification)'}`, `${done} of ${EX.length} checked`,
      '', 'CHANGE', ...line('change'), '', 'REMOVE', ...line('remove'), '', 'CORRECT AND SAFE', ...line('ok'), '', 'NOT CHECKED', ...open].join('\n');
  }
  document.addEventListener('input', (e) => { if (e.target.id !== 'out') update(); });
  $('copy').addEventListener('click', async () => {
    update();
    try { await navigator.clipboard.writeText($('out').value); $('copy').textContent = 'Copied'; }
    catch { $('out').focus(); $('out').select(); $('copy').textContent = 'Select and copy below'; }
    setTimeout(() => { $('copy').textContent = 'Copy my answers'; }, 2500);
  });
  update();
})();
