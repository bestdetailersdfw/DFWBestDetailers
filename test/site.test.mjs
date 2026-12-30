import test from 'node:test'; import assert from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import handler, { parse, estimate, NAMES } from '../api/quote.js';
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
test('price follows vehicle size and add-ons', () => {
  assert.equal(estimate('interior', 'sedan', []).text, '$199 to $250'); assert.equal(estimate('full', 'minivan', []).text, '$349 to $400');
  assert.equal(estimate('full', 'small-suv', ['pet-hair', 'clay']).text, '$369 to $460');
  assert.deepEqual(estimate('interior', 'sedan', ['clay']).names, []); assert.equal(estimate('exterior', 'pickup', ['clay']).text, 'from $175'); assert.equal(estimate('unsure', 'sedan', []).text, null);
  assert.match(parse(base).message, /\$369 to \$460.*Pet hair removal, Clay bar/); assert.equal(parse(base).vehicle, 'Small SUV');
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
test('full detail packages', () => {
  const full = { ...base, vehicle: 'sedan', addons: [] };
  const g = parse({ ...full, package: 'gold' }); assert.equal(g.service, 'Full Detail: Gold Premium'); assert.match(g.message, /\$249 to \$300/);
  const m = parse({ ...full, package: 'masterpiece', addons: ['clay', 'pet-hair'] }); assert.equal(m.service, 'Full Detail: Masterpiece Detail'); assert.doesNotMatch(m.message, /Clay|Estimate/); assert.match(m.message, /Pet hair/);
  assert.equal(parse({ ...full, package: 'nope' }).service, 'Full Detail'); assert.equal(parse({ ...full, service: 'interior', package: 'gold' }).service, 'Interior Deep Detail');
});
