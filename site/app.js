const $ = (s, r = document) => r.querySelector(s);
const burger = $('.burger'), menu = $('#menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
const es = document.documentElement.lang === 'es';
const TEL = '972-503-9812';
// Pack prices follow the vehicle buttons
for (const d of document.querySelectorAll('.pricer')) {
  const pick = b => { d.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); d.querySelectorAll('article').forEach(a => { $('.cost strong', a).textContent = (es ? 'Desde $' : 'From $') + JSON.parse(a.dataset.p)[b.dataset.v]; const l = $('.btn', a), u = new URL(l.href); u.searchParams.set('vehicle', b.dataset.v); l.href = u; }); };
  $('.tabs', d).hidden = false; d.addEventListener('click', e => { const b = e.target.closest('.tabs button'); if (b) pick(b); }); pick($('.tabs button', d));
}
// FAQ topics: without this script every topic is simply shown
const tp = $('.topics');
if (tp) {
  const show = b => { tp.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); tp.querySelectorAll('[data-g]').forEach(g => { g.hidden = g.dataset.g !== b.dataset.t; }); };
  $('.tabs', tp).hidden = false; $('.tabs', tp).addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b); }); show($('.tabs button', tp));
}
document.addEventListener('click', e => { const b = e.target.closest('[data-plan]'); if (b) $(`[name=service][value=${b.dataset.plan}]`).checked = true; });
const about = new URLSearchParams(location.search).get('about'), msg = $('[data-kind=contact] [name=message]'), topic = about && msg && JSON.parse(msg.dataset.about)[about];
if (topic) msg.value = topic;
for (const f of document.querySelectorAll('.card-form')) {
  const day = f.date, d = new Date();
  if (day) day.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const sync = () => {
    const g = $('#gift-preview'); if (!g || !f.recipient) return;
    $('.g-name', g).textContent = f.querySelector('[name=service]:checked').dataset.name;
    $('.g-to', g).textContent = f.recipient.value.trim() ? (es ? 'Para ' : 'For ') + f.recipient.value.trim() : (es ? 'Para alguien especial' : 'For someone special');
  };
  f.addEventListener('input', sync); sync();
  const err = $('.err', f), btn = $('[type=submit]', f), label = btn.textContent;
  const key = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  const fail = (m, el) => { err.textContent = m; err.hidden = false; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } };
  f.addEventListener('submit', async e => {
    e.preventDefault(); err.hidden = true; f.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
    for (const el of f.querySelectorAll('[required]')) if (!el.value.trim()) return fail((es ? 'Falta: ' : 'Please fill in: ') + el.labels[0].firstChild.textContent.trim(), el);
    if (f.zip && !/^\d{5}$/.test(f.zip.value.trim())) return fail(es ? 'Escribe un código postal de 5 dígitos.' : 'Enter a 5-digit ZIP code.', f.zip);
    if (f.agree && !f.agree.checked) return fail(es ? 'Marca la casilla para aceptar antes de enviar.' : 'Please check the box to agree before you send.', f.agree);
    if (f.phone.value.replace(/\D/g, '').length < 10) return fail(es ? 'Escribe un teléfono de 10 dígitos.' : 'Enter a 10-digit phone number.', f.phone);
    if (f.email && f.email.value && !f.email.checkValidity()) return fail(es ? 'Revisa el correo.' : 'Check the email address.', f.email);
    btn.disabled = true; btn.textContent = es ? 'Enviando' : 'Sending';
    try {
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), kind: f.dataset.kind, language: f.dataset.lang, key, from: window.cameFrom?.() }) });
      if (!r.ok) throw 0;
      const n = { kind: f.dataset.kind, key }; try { sessionStorage.setItem('sent', JSON.stringify(n)); } catch { /* private mode */ }
      return location.assign((es ? '/es' : '') + '/thank-you/request');
    } catch { fail(es ? `No se envió. Tus datos siguen aquí: intenta de nuevo o llama al ${TEL}.` : `That did not send. Your details are still here: try again or call ${TEL}.`); }
    btn.disabled = false; btn.textContent = label;
  });
}

// Confirmation pages: show what was asked for, and count it once even if the page is reloaded
if (location.pathname.includes('/thank-you/')) {
  let s; try { s = JSON.parse(sessionStorage.getItem('sent')); } catch { /* none */ }
  const box = $('#asked');
  if (s?.rows?.length && location.pathname.endsWith('/booking')) { box.replaceChildren(...s.rows.map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), x = document.createElement('dd'); t.textContent = k; x.textContent = v; d.append(t, x); return d; })); box.hidden = false; }
  if (s && !s.counted) { window.track?.('lead', { lead_type: s.kind, transaction_id: s.key, ...(s.value ? { value: s.value, currency: 'USD' } : {}) }); s.counted = true; try { sessionStorage.setItem('sent', JSON.stringify(s)); } catch { /* private mode */ } }
}
