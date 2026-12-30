// Booking page: service, add-ons, schedule, details, with a live summary.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (new URLSearchParams(location.search).get('service') === 'maintenance') return location.replace((document.documentElement.lang === 'es' ? '/es' : '') + '/maintenance-plan');
  if (['exterior', 'ceramic', 'fleet', 'bio', 'unsure'].includes(new URLSearchParams(location.search).get('service'))) return location.replace((document.documentElement.lang === 'es' ? '/es' : '') + '/contact?about=' + new URLSearchParams(location.search).get('service'));
  const f = $('.book'), es = document.documentElement.lang === 'es', L = (a, b) => (es ? b : a), q = new URLSearchParams(location.search), TEL = '972-503-9812';
  const P = JSON.parse($('#packs').textContent), next = $('.next', f), back = $('.back', f), err = $('.err', f), steps = $$('.bstep', f), marks = $$('.track li');
  let at = 0, date = '';
  const pick = () => f.querySelector('[name=pick]:checked'), deep = f.elements.deep, svc = () => (pick().value === 'interior' && deep.checked ? 'deep' : pick().value), m = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const vehicle = () => f.querySelector('[name=vehicle]:checked'), adds = () => $$('[name=addons]:checked:enabled', f);
  const text = el => el.closest('label').querySelector('b').textContent;
  const range = p => P[p][vehicle().value], PLAIN = text($('[value=interior]', f)), DEEP = $('.deepsw b', f).textContent;
  const OFF = f.dataset.off.split(',').filter(Boolean).map(Number), loc = es ? 'es-US' : 'en-US', fmt = (d, o) => new Date(d + 'T12:00').toLocaleDateString(loc, o);
  const arrive = () => f.querySelector('[name=time]:checked');

  const path = () => steps.filter(s => !s.classList.contains('adds') || $$('[name=addons]', f).some(x => !x.disabled));
  const sync = () => {
    const s = svc(), card = $('[value=interior]', f);
    $('.deepbox', f).hidden = pick().value !== 'interior'; card.closest('label').querySelector('b').textContent = deep.checked ? DEEP : PLAIN; $('.deepsw em', f).textContent = L('from ', 'desde ') + m(range('deep')[0]);
    $$('.addlist label', f).forEach(x => { const i = x.firstElementChild; x.hidden = i.disabled = !x.dataset.for.split(' ').includes(s); });
    $$('.addgroup', f).forEach(g => { g.hidden = !$$('label', g).some(x => !x.hidden); });
    $$('.packlist>label', f).forEach(x => { const k = x.firstElementChild.value, r = range(k === 'interior' && deep.checked ? 'deep' : k); { $('.pr', x).textContent = L('from ', 'desde ') + m(r[0]); $('.tip', x).textContent = L(`Up to ${m(r[1])} depending on condition. Anything more is approved with you first.`, `Hasta ${m(r[1])} según la condición. Cualquier extra se aprueba contigo primero.`); } });
    const a = adds(), lo = a.reduce((t, x) => t + +x.dataset.lo, 0), hi = a.reduce((t, x) => t + +x.dataset.hi, 0), r = range(s);
    const price = hi > lo ? `${m(r[0] + lo)} – ${m(r[0] + hi)}` : L('from ', 'desde ') + m(r[0] + lo);
    $$('.now').forEach(x => { x.textContent = price; });
    $('.barsub', f).textContent = text(pick());
    $('.sum .tip').textContent = L(`Heavier dirt can raise this to about ${m(r[1] + hi)}. You approve it first.`, `Si está más sucio puede subir a unos ${m(r[1] + hi)}. Tú lo apruebas primero.`);
    $('.count', f).textContent = a.length ? a.length + (a.length > 1 ? L(' add-ons selected', ' complementos elegidos') : L(' add-on selected', ' complemento elegido')) : '';
    const w = arrive(), rows = [[L('Vehicle', 'Vehículo'), text(vehicle())], [L('Pack', 'Paquete'), text(pick())], [L('Add-ons', 'Extras'), a.map(text)], [L('Date', 'Fecha'), at && date && path().indexOf($('.when', f)) <= at ? fmt(date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : ''], [L('Arrival', 'Llegada'), w ? `${text(w)}, ${w.closest('label').querySelector('small').textContent}` : '']].filter(x => x[1].length);
    $('.sum dl').replaceChildren(...rows.map(([x, y]) => { const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = x; if (Array.isArray(y)) y.forEach(z => { const c = document.createElement('span'); c.textContent = z; v.append(c); }); else v.textContent = y; d.append(t, v); return d; }));
    const p = path(); marks.forEach((m, i) => { const n = p.indexOf(steps[i]); m.hidden = n < 0; m.className = n === at ? 'on' : n < at ? 'ok' : ''; m.toggleAttribute('aria-current', n === at); });
  };
  const show = (n, move = true) => {
    const p = path(); at = Math.max(0, Math.min(n, p.length - 1)); const last = at === p.length - 1;
    steps.forEach(s => { s.hidden = s !== p[at]; }); $('.bintro').classList.toggle('small', at > 0); back.hidden = !at; err.hidden = true;
    next.textContent = last ? next.dataset.send : next.dataset.next; sync();
    if (move) window.track?.(last ? 'book_details' : p[at].classList.contains('when') ? 'book_schedule' : 'book_start');
    if (move) { scrollTo({ top: 0, behavior: 'instant' }); p[at].focus({ preventScroll: true }); }
  };

  // Next 12 working days, starting tomorrow
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, later = f.elements.later;
  const cal = () => {
    const out = []; for (let n = 1; out.length < 12; n++) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); if (!OFF.includes(d.getDay())) out.push(iso(d)); }
    date ||= out[0]; later.min = out[0];
    $('.days', f).replaceChildren(...out.map(d => { const b = document.createElement('button'), s = document.createElement('small'), t = document.createElement('b'); b.type = 'button'; b.dataset.d = d; b.setAttribute('aria-pressed', d === date); s.textContent = fmt(d, { weekday: 'short' }); t.textContent = fmt(d, { month: 'short', day: 'numeric' }); b.append(s, t); return b; }));
  };
  later.addEventListener('change', () => { err.hidden = true; if (!later.value) return; if (later.value < later.min || OFF.includes(new Date(later.value + 'T12:00').getDay())) { later.value = ''; return fail(L('We are closed that day. Pick another one.', 'Ese día no trabajamos. Elige otro.'), later); } date = later.value; cal(); sync(); });
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { date = b.dataset.d; later.value = ''; err.hidden = true; cal(); sync(); $(`[data-d="${date}"]`, f).focus(); }
    else if (b.classList.contains('noadd')) { $$('[name=addons]', f).forEach(x => { x.checked = false; }); show(at + 1); }
    else if (b.classList.contains('help')) { e.preventDefault(); const t = b.nextElementSibling; t.hidden = !t.hidden; b.setAttribute('aria-expanded', !t.hidden); }
  });
  $('.sum .help').addEventListener('click', e => { const b = e.currentTarget, t = $('.sum .tip'); t.hidden = !t.hidden; b.setAttribute('aria-expanded', !t.hidden); });
  f.addEventListener('change', sync); back.addEventListener('click', () => show(at - 1));
  $('.promo button').addEventListener('click', () => { const i = $('.promo input'), n = $('.promo p'); n.hidden = false; n.textContent = i.value.trim() ? L('Added. We check it when we confirm your price.', 'Agregado. Lo revisamos al confirmar tu precio.') : L('Enter a code first.', 'Escribe un código primero.'); });

  // Choices that arrive in the link
  const want = $$('[name=pick]', f).find(x => x.value === (q.get('service') === 'deep' ? 'interior' : q.get('service'))); if (want) want.checked = true; if (q.get('service') === 'deep') deep.checked = true;
  const v = $$('[name=vehicle]', f).find(x => x.value === (q.get('vehicle') === 'pickup' ? 'large-suv' : q.get('vehicle'))); if (v) v.checked = true;
  $$('[name=addons]', f).forEach(x => { if (q.getAll('addon').includes(x.value)) x.checked = true; });
  if (q.get('city')) f.city.value = q.get('city').slice(0, 60);
  const key = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  function fail(m, el) { err.textContent = m; err.hidden = false; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } }
  cal(); show(0, false); window.track?.('book_start');

  f.addEventListener('submit', async e => {
    e.preventDefault(); const p = path(); err.hidden = true; $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
    if (p[at].classList.contains('when') && !arrive()) return fail(L('Choose an arrival window.', 'Elige un horario de llegada.'));
    if (at < p.length - 1) return show(at + 1);
    for (const el of $$('[required]', f)) if (el.type !== 'checkbox' && !el.value.trim()) return fail(L('Please fill in: ', 'Falta: ') + el.labels[0].firstChild.textContent.trim(), el);
    if (f.phone.value.replace(/\D/g, '').length < 10) return fail(L('Enter a 10-digit phone number.', 'Escribe un teléfono de 10 dígitos.'), f.phone);
    if (!/^\d{5}$/.test(f.zip.value.trim())) return fail(L('Enter a 5-digit ZIP code.', 'Escribe un código postal de 5 dígitos.'), f.zip);
    if (!f.agree.checked) return fail(L('Please check the box to agree before you send.', 'Marca la casilla para aceptar antes de enviar.'), f.agree);
    next.disabled = true; next.textContent = L('Sending', 'Enviando');
    try {
      const d = Object.fromEntries(new FormData(f)); delete d.pick; delete d.later; delete d.deep;
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, service: svc(), addons: adds().map(x => x.value), date, promo: $('.promo input').value, kind: 'quote', language: es ? 'es' : 'en', key, from: window.cameFrom?.() }) });
      if (!r.ok) throw 0;
      const rows = $$('.sum dl > div').map(x => [x.firstChild.textContent, [...x.lastChild.childNodes].map(y => y.textContent).join(', ')]).concat([[L('Estimate', 'Estimado'), $('.sum .now').textContent]]);
      try { sessionStorage.setItem('sent', JSON.stringify({ kind: 'booking', key, rows, value: range(svc())[0] + adds().reduce((t, x) => t + +x.dataset.lo, 0) })); } catch { /* private mode */ }
      return location.assign((es ? '/es' : '') + '/thank-you/booking');
    } catch { fail(L(`That did not send. Your details are still here: try again or call ${TEL}.`, `No se envió. Tus datos siguen aquí: intenta de nuevo o llama al ${TEL}.`)); }
    next.disabled = false; next.textContent = next.dataset.send;
  });
})();
