const $ = (s, r = document) => r.querySelector(s);
const burger = $('.burger'), menu = $('#menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
const es = document.documentElement.lang === 'es', q = new URLSearchParams(location.search);
const TEL = '972-503-9812';
const P = JSON.parse($('#prices').textContent);
const money = (a, b) => (a === b ? '$' + a : `$${a}${es ? ' a ' : ' to '}$${b}`);
const estimate = (service, size, extras = [], pack = 'gold') => {
  if (service === 'full' && !P.packs[pack].sizes) return es ? 'Te cotizamos' : 'We will quote it';
  const r = service === 'full' ? P.packs[pack].sizes[size] : P.sizes[size]?.[service], add = extras.reduce((t, x) => [t[0] + +x.dataset.lo, t[1] + +x.dataset.hi], [0, 0]);
  if (r) return money(r[0] + add[0], r[1] + add[1]);
  const f = P.from[service] ?? P.sizes.sedan[service]?.[0];
  return f ? (es ? 'Desde $' : 'From $') + (f + add[0]) : es ? 'Te cotizamos' : 'We will quote it';
};
const st = $('.starter');
if (st) { const show = () => { $('.est', st).textContent = estimate(st.service.value, st.vehicle.value); }; st.addEventListener('change', show); show(); }
for (const f of document.querySelectorAll('.card-form')) {
  for (const n of ['service', 'vehicle', 'package']) { const el = [...f.querySelectorAll(`[name=${n}]`)].find(x => x.value === q.get(n)); if (el) el.checked = true; }
  if (q.get('city') && f.city) f.city.value = q.get('city').slice(0, 60);
  const bio = $('.bio', f), day = f.date, d = new Date();
  if (day) day.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const sync = () => {
    if (bio) bio.hidden = f.service.value !== 'bio';
    const box = $('.total', f);
    if (box) {
      const s = f.service.value, pack = f.package.value, has = s === 'full' ? P.packs[pack].includes : [];
      f.querySelectorAll('.picks label').forEach(x => { x.hidden = x.firstChild.disabled = !x.dataset.for.split(' ').includes(s) || has.includes(x.firstChild.value); });
            $('.est', box).textContent = estimate(s, f.vehicle.value, [...f.querySelectorAll('[name=addons]:checked:enabled')], pack);
    }
    const g = $('#gift-preview'); if (!g || !f.recipient) return;
    $('.g-name', g).textContent = f.querySelector('[name=service]:checked').dataset.name;
    $('.g-to', g).textContent = f.recipient.value.trim() ? (es ? 'Para ' : 'For ') + f.recipient.value.trim() : (es ? 'Para alguien especial' : 'For someone special');
  };
  f.addEventListener('input', sync); sync();
  const err = $('.err', f), btn = $('[type=submit]', f), label = btn.textContent;
  // Quote form: one short screen at a time.
  const steps = [...f.querySelectorAll('.step')], back = $('.back', f); let at = 0;
  const path = () => steps.filter(x => x.classList.contains('package') ? f.service.value === 'full' : !x.classList.contains('extras') || ['interior', 'full', 'exterior'].includes(f.service.value));
  const show = (n, move = true) => {
    const p = path(); at = Math.max(0, Math.min(n, p.length - 1)); const last = at === p.length - 1;
    steps.forEach(x => { x.hidden = x !== p[at]; }); back.hidden = !at; $('.fine', f).hidden = !last; err.hidden = true;
    btn.textContent = last ? label : btn.dataset.next;
    $('.where').textContent = `${at + 1}/${p.length} ${p[at].dataset.name}`;
    if (move) { scrollTo({ top: 0, behavior: 'instant' }); (last ? f.elements.name : (p[at].querySelector('input:checked:enabled') || p[at].querySelector('input:enabled'))).focus({ preventScroll: true }); }
  };
  if (steps.length) {
    back.addEventListener('click', () => show(at - 1));
    f.service.forEach?.(x => x.addEventListener('change', () => show(at, false)));
    show(q.get('service') && q.get('vehicle') ? 1 : 0, false);
  }
  const key = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  const fail = (m, el) => { err.textContent = m; err.hidden = false; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } };
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (steps.length && at < path().length - 1) return show(at + 1); err.hidden = true; f.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
    for (const el of f.querySelectorAll('[required]')) if (!el.value.trim()) return fail((es ? 'Falta: ' : 'Please fill in: ') + el.labels[0].firstChild.textContent.trim(), el);
    if (f.phone.value.replace(/\D/g, '').length < 10) return fail(es ? 'Escribe un teléfono de 10 dígitos.' : 'Enter a 10-digit phone number.', f.phone);
    if (f.email && f.email.value && !f.email.checkValidity()) return fail(es ? 'Revisa el correo.' : 'Check the email address.', f.email);
    btn.disabled = true; btn.textContent = es ? 'Enviando' : 'Sending';
    try {
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), addons: new FormData(f).getAll('addons'), kind: f.dataset.kind, language: f.dataset.lang, key }) });
      if (!r.ok) throw 0;
      f.hidden = true; const done = f.nextElementSibling; done.hidden = false; done.focus(); done.scrollIntoView({ block: 'center' });
      window.va?.('event', { name: 'lead', data: { kind: f.dataset.kind } });
    } catch { fail(es ? `No se envió. Tus datos siguen aquí: intenta de nuevo o llama al ${TEL}.` : `That did not send. Your details are still here: try again or call ${TEL}.`); }
    btn.disabled = false; btn.textContent = label;
  });
}
