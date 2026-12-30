// Ad pages: two-step booking card, and the thank-you page
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const f = $('#book');
if (f) {
  const steps = $$('[data-step]', f), err = $('.err', f), send = $('[type=submit]', f), key = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
  const d = new Date(), iso = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; f.date.min = iso(d); d.setDate(d.getDate() + 1); f.date.value = iso(d);
  const offer = () => $('[name=offer]:checked', f), price = o => JSON.parse(o.dataset.p)[$('[name=vehicle]:checked', f).value];
  const sync = () => $$('[name=offer]', f).forEach(o => { $('em', o.parentNode).textContent = 'From $' + price(o); }); f.addEventListener('change', sync); sync();
  const fail = (m, el) => { err.textContent = m; err.hidden = false; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } };
  const check = s => { err.hidden = true; $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid')); for (const el of $$('[required]', s)) if (!el.value.trim()) { fail('Please fill in: ' + el.labels[0].firstChild.textContent.trim(), el); return false; } return true; };
  const show = n => { steps.forEach((s, i) => { s.hidden = i !== n; }); $('.stepno', f).textContent = `Step ${n + 1} of 2`; err.hidden = true; if (f.getBoundingClientRect().top < 0) f.scrollIntoView(); };
  const next = () => { if (!check(steps[0])) return; if (f.date.value < f.date.min) return fail('Choose today or a later day.', f.date); show(1); f.name.focus({ preventScroll: true }); window.track?.('step_1'); };
  $('[data-next]', f).addEventListener('click', next); $('[data-back]', f).addEventListener('click', () => show(0));
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (steps[1].hidden) return next(); if (!check(steps[1])) return;
    if (f.phone.value.replace(/\D/g, '').length < 10) return fail('Enter a 10-digit phone number.', f.phone);
    if (!/^\d{5}$/.test(f.zip.value.trim())) return fail('Enter a 5-digit ZIP code.', f.zip);
    if (f.email.value && !f.email.checkValidity()) return fail('Check the email address.', f.email);
    send.disabled = true; send.textContent = 'Sending';
    try {
      const o = offer(), b = Object.fromEntries(new FormData(f)); delete b.offer;
      const r = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...b, service: o.dataset.service, addons: o.dataset.adds ? o.dataset.adds.split(',') : [], state: 'TX', kind: 'quote', language: 'en', key, from: window.cameFrom?.() }) });
      if (!r.ok) throw 0;
      const name = $('b', o.parentNode).textContent, day = new Date(f.date.value + 'T12:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      try { sessionStorage.setItem('sent', JSON.stringify({ kind: 'booking', key, value: price(o), name, rows: [['Service', name], ['Vehicle', $('[name=vehicle]:checked', f).parentNode.textContent.trim()], ['Day', day], ['Arrival', f.time.selectedOptions[0].textContent], ['Price', 'From $' + price(o)]] })); } catch { /* private mode */ }
      return location.assign('/ads/thank-you');
    } catch { fail('That did not send. Your details are still here: try again or call 972-503-9812.'); }
    send.disabled = false; send.textContent = 'Request my booking';
  });
}
