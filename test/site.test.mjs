import test from 'node:test'; import assert from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import handler, { parse, extras, estimate, NAMES } from '../api/quote.js';
execFileSync('node', ['build.mjs']);
const files = readdirSync('dist', { recursive: true }).filter(f => f.endsWith('.html'));
test('every internal link and asset exists', () => {
  for (const f of files) for (const [, l] of readFileSync('dist/' + f, 'utf8').matchAll(/(?:href|src|action)="(\/[^"#?]*)/g)) {
    if (l.startsWith('/_vercel')) continue;
    assert.ok(l === '/' || existsSync('dist' + l) || existsSync('dist' + l + '.html'), `${f} -> ${l}`);
  }
});
test('every old address still works', () => {
  const S = ['maintenance-wash', 'interior-detail', 'exterior-detail', 'full-detail', 'ceramic-coating', 'bio-cleaning'].map(x => 'services/' + x), B = ['tesla', 'ram', 'mercedes', 'ferrari', 'lamborghini', 'bmw', 'porsche', 'audi'].map(x => 'brands/' + x);
  for (const p of ['services', 'add-ons', 'locations', 'about', 'contact', 'faq', 'pricing', 'quote', ...S, ...B]) for (const l of ['', 'es/']) assert.ok(existsSync(`dist/${l}${p}.html`), l + p);
});
test('titles and descriptions are unique', () => { const s = new Set(); for (const f of files) { const h = readFileSync('dist/' + f, 'utf8'), k = h.match(/<title>(.*?)<\/title>/)[1] + '|' + f.startsWith('es'); assert.ok(!s.has(k), k); s.add(k); assert.equal((h.match(/<h1/g) || []).length, 1, f); } });
const base = { kind: 'quote', name: 'Test', phone: '972-555-0100', service: 'full', vehicle: 'small-suv', addons: ['pet-hair', 'clay'], city: 'Plano', key: 'k1' };
test('validation', () => {
  assert.equal(parse(base).service, 'Full Detail'); assert.equal(parse({ ...base, phone: '123' }), null); assert.equal(parse({ ...base, service: 'constructor' }), null); assert.equal(parse({ ...base, service: 'gift-full' }), null);
  const g = parse({ ...base, kind: 'gift_card', service: 'gift-ceramic', recipient: 'Ana', city: '' }); assert.match(g.message, /For: Ana/); assert.match(NAMES['gift-deep-interior'], /199/);
});
const run = async (body, ok) => { let calls = [], out = {}; globalThis.fetch = async (u, o) => { calls.push([u, JSON.parse(o.body)]); return { ok: ok(u), status: ok(u) ? 201 : 500 }; }; Object.assign(process.env, { SUPABASE_URL: 'https://db', SUPABASE_SERVICE_ROLE_KEY: 'x', RESEND_API_KEY: 'y', LEAD_EMAILS: 'a@x.com,b@x.com' }); const res = { setHeader() {}, status(c) { out.code = c; return this; }, json(j) { out.body = j; } }; console.error = () => {}; await handler({ method: 'POST', body, headers: { 'x-forwarded-for': String(Math.random()) } }, res); return { ...out, calls }; };
test('saves then emails both owners', async () => { const r = await run(base, () => true); assert.equal(r.code, 200); assert.equal(r.calls.length, 2); assert.deepEqual(r.calls[1][1].to, ['a@x.com', 'b@x.com']); });
test('still succeeds if only one route works, and says so in the email', async () => { const r = await run(base, u => u.includes('resend')); assert.equal(r.code, 200); assert.match(r.calls[1][1].html, /NO, keep this email/); });
test('tells the visitor when nothing worked', async () => { assert.equal((await run(base, () => false)).code, 502); });
test('spam trap sends nothing', async () => { assert.equal((await run({ ...base, company: 'x' }, () => true)).calls.length, 0); });
test('html in names is escaped', async () => { const r = await run({ ...base, name: '<img src=x>' }, () => true); assert.ok(!r.calls[1][1].html.includes('<img')); });
test('packages and add-ons', () => {
  const p = x => parse({ ...base, ...x });
  assert.equal(p({ package: 'gold' }).service, 'Full Detail: Gold Premium'); assert.equal(p({ package: 'nope' }).service, 'Full Detail');
  assert.equal(p({ service: 'interior', package: 'gold' }).service, 'Interior Detail'); assert.equal(p({ service: 'interior', package: 'deep-shampoo' }).service, 'Interior Detail: Deep Shampoo');
  assert.equal(p({ service: 'exterior', package: 'wax-buff', addons: ['clay', 'engine'] }).message, 'Add-ons: Engine bay cleaning ($50 to $100)');
  assert.equal(p({ package: 'gold' }).message, 'Estimate shown: $369 to $409 | Add-ons: Pet hair removal ($40 to $80), Clay bar treatment ($50)'); assert.equal(p({ service: 'ceramic', package: '10-year' }).service, 'Ceramic Coating: 10 Year Armor');
  assert.equal(p({ service: 'fleet', fleet: '12 vans, monthly' }).message, 'Vehicles: 12 vans, monthly'); assert.deepEqual(extras('exterior', ['pet-hair']), []);
});
test('booking schedule and price', () => {
  const b = parse({ ...base, package: 'gold', vehicle: 'minivan', addons: ['biohazard'], date: '2027-01-15', time: 'midday', street: '1 Main St', state: 'TX', zip: '75024', promo: 'SPRING<', agree: 'yes' });
  assert.equal(b.preferred_date, '2027-01-15'); assert.equal(b.address, '1 Main St, Plano, TX 75024');
  assert.equal(b.message, 'Estimate shown: $499 to $599 | Add-ons: Vomit, urine or biohazard ($150 to $250) | Arrival: Midday, 11:30 AM – 1:30 PM | Promo code: SPRING< | Agreed to terms and to texts or calls about this booking');
  assert.equal(estimate('interior', 'sedan', [], undefined), null); assert.equal(estimate('bio', 'sedan', []), 'from $150');
});
test('pages have no broken values and prices match the list', () => {
  for (const f of [...files, 'llms.txt', 'llms-full.txt']) assert.doesNotMatch(readFileSync('dist/' + f, 'utf8'), /undefined|\[object|NaN/, f);
  const h = readFileSync('dist/pricing.html', 'utf8'); for (const x of [249, 199, 299, 399]) assert.ok(h.includes(`From $${x}</strong>`), x);
  assert.equal(estimate('interior', 'minivan', ['pet-hair', 'ozone'], { sizes: { minivan: [499, 750] }, includes: ['ozone'] }), '$539 to $579');
  assert.match(readFileSync('dist/quote.html', 'utf8'), /data-off=""/);
});

import { CITIES } from '../data/content.mjs';
test('city pages are written separately, not copied', () => {
  const sh = c => { const w = [c.p[0][0], c.p[1][0], c.q[0][0], c.q[1][0]].join(' ').toLowerCase().replace(/[^a-z0-9$ ]/g, '').split(/\s+/), s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
  const all = CITIES.map(c => [c.name, sh(c)]); let worst = [0];
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const n = [...all[i][1]].filter(x => all[j][1].has(x)).length / Math.min(all[i][1].size, all[j][1].size); if (n > worst[0]) worst = [n, all[i][0], all[j][0]]; }
  console.log('most alike:', worst); assert.ok(worst[0] < 0.12);
  assert.equal(new Set(CITIES.map(c => c.slug)).size, CITIES.length); assert.equal(new Set(CITIES.map(c => c.q[0][0])).size, CITIES.length);
  for (const c of CITIES) for (const x of [...c.p, ...c.q]) assert.ok(x[0] && x[1] && x[0] !== x[1], c.name);
});
