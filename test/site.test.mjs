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
  assert.match(readFileSync('vercel.json', 'utf8'), /services\/maintenance-wash", "destination": "\/maintenance-plan/);
  const S = ['interior-detail', 'exterior-detail', 'full-detail', 'ceramic-coating', 'bio-cleaning'].map(x => 'services/' + x), B = ['tesla', 'ram', 'mercedes', 'ferrari', 'lamborghini', 'bmw', 'porsche', 'audi'].map(x => 'brands/' + x);
  for (const p of ['services', 'add-ons', 'locations', 'about', 'contact', 'faq', 'pricing', 'quote', ...S, ...B]) for (const l of ['', 'es/']) assert.ok(existsSync(`dist/${l}${p}.html`), l + p);
});
test('titles and descriptions are unique', () => { const s = new Set(); for (const f of files) { const h = readFileSync('dist/' + f, 'utf8'), k = h.match(/<title>(.*?)<\/title>/)[1] + '|' + f.startsWith('es'); assert.ok(!s.has(k), k); s.add(k); assert.equal((h.match(/<h1/g) || []).length, 1, f); } });
const base = { kind: 'quote', name: 'Test', phone: '972-555-0100', service: 'full', vehicle: 'small-suv', addons: ['pet-hair', 'clay'], city: 'Plano', key: 'k1' };
test('validation', () => {
  assert.equal(parse(base).service, 'Interior + Exterior (Full Detail)'); assert.equal(parse({ ...base, phone: '123' }), null); assert.equal(parse({ ...base, service: 'constructor' }), null); assert.equal(parse({ ...base, service: 'gift-full' }), null);
  const g = parse({ ...base, kind: 'gift_card', service: 'gift-ceramic', recipient: 'Ana', city: '' }); assert.match(g.message, /For: Ana/); assert.match(NAMES['gift-deep-interior'], /199/);
});
const run = async (body, ok) => { let calls = [], out = {}; globalThis.fetch = async (u, o) => { calls.push([u, JSON.parse(o.body)]); return { ok: ok(u), status: ok(u) ? 201 : 500 }; }; Object.assign(process.env, { SUPABASE_URL: 'https://db', SUPABASE_SERVICE_ROLE_KEY: 'x', RESEND_API_KEY: 'y', LEAD_EMAILS: 'a@x.com,b@x.com' }); const res = { setHeader() {}, status(c) { out.code = c; return this; }, json(j) { out.body = j; } }; console.error = () => {}; await handler({ method: 'POST', body, headers: { 'x-forwarded-for': String(Math.random()) } }, res); return { ...out, calls }; };
test('saves then emails both owners', async () => { const r = await run(base, () => true); assert.equal(r.code, 200); assert.equal(r.calls.length, 2); assert.deepEqual(r.calls[1][1].to, ['a@x.com', 'b@x.com']); });
test('still succeeds if only one route works, and says so in the email', async () => { const r = await run(base, u => u.includes('resend')); assert.equal(r.code, 200); assert.match(r.calls[1][1].html, /NO, keep this email/); });
test('tells the visitor when nothing worked', async () => { assert.equal((await run(base, () => false)).code, 502); });
test('spam trap sends nothing', async () => { assert.equal((await run({ ...base, company: 'x' }, () => true)).calls.length, 0); });
test('html in names is escaped', async () => { const r = await run({ ...base, name: '<img src=x>' }, () => true); assert.ok(!r.calls[1][1].html.includes('<img')); });
test('packs, add-ons and schedule', () => {
  const p = x => parse({ ...base, ...x });
  assert.equal(p({}).service, 'Interior + Exterior (Full Detail)'); assert.equal(p({ service: 'interior' }).service, 'Interior Detail');
  assert.equal(p({}).message, 'Estimate shown: $344 to $384 | Add-ons: Pet hair removal ($40 to $80), Clay bar treatment ($50)');
  const b = p({ vehicle: 'minivan', addons: ['biohazard'], date: '2027-01-17', time: 'after', street: '1 Main St', state: 'TX', zip: '75024', promo: 'X', agree: 'yes' });
  assert.equal(b.address, '1 Main St, Plano, TX 75024'); assert.equal(b.preferred_date, '2027-01-17'); assert.match(b.message, /\$474 to \$574.*Arrival: After hours, By special request \| Promo code: X \| Agreed/);
  assert.equal(estimate('interior', 'sedan', []), 'from $159'); assert.equal(estimate('interior', 'sedan', ['pet-hair']), '$199 to $239'); assert.equal(p({ service: 'deep' }).service, 'Deep Interior Detail'); assert.equal(estimate('deep', 'sedan', []), 'from $199.97'); assert.equal(estimate('deep', 'minivan', ['pet-hair']), '$339.97 to $379.97'); assert.deepEqual(extras('deep', ['shampoo-seats', 'shampoo-carpets']), []); assert.equal(estimate('full', 'sedan', ['shampoo-seats', 'shampoo-carpets']), 'from $325'); assert.equal(estimate('ceramic', 'sedan', []), null); assert.deepEqual(extras('exterior', ['pet-hair']), []);
});
test('maintenance plan', () => {
  const r = parse({ ...base, service: 'plan-8', street: '1 Main', zip: '75024', agree: 'yes' });
  assert.equal(r.service, 'Maintenance Plan: Every 8 weeks'); assert.match(r.message, /^\$139 per visit, 7 visits, 1-year commitment \| Checked: understands/); assert.doesNotMatch(r.message, /Add-ons|Estimate/);
  assert.equal(parse({ ...base, service: 'plan-4' }), null); assert.match(readFileSync('dist/maintenance-plan.html', 'utf8'), /\$1,807.*\$1,251.*\$973/s);
});
test('no broken values, and the old packages are gone', () => {
  for (const f of [...files, 'llms.txt', 'llms-full.txt']) assert.doesNotMatch(readFileSync('dist/' + f, 'utf8'), /undefined|\[object|NaN|Gold Premium|Masterpiece|Mold Reset|Deep Shampoo|Full Maintenance|10H|Year Shield/, f);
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
import owner, { sign, good, reportJob } from '../api/owner.js'; import event from '../api/event.js';
const res = () => ({ h: {}, setHeader(k, v) { this.h[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; }, end() { return this; } });
const own = async (o, reply = () => []) => { const calls = []; globalThis.fetch = async (u, q) => { calls.push([u, q]); return { ok: true, status: 200, json: async () => reply(u) }; }; const r = res(); await owner({ headers: { 'content-type': 'application/json' }, ...o }, r); return { r, calls }; };
test('owner page is closed without a valid sign-in', async () => {
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'x';
  for (const cookie of ['', 'owner=1.2', 'owner=' + sign('link', 9e5), 'owner=' + sign('session', -1)]) for (const o of [{ method: 'GET' }, { method: 'POST', body: { action: 'update', id: 'a', status: 'done' } }, { method: 'POST', body: { action: 'add', name: 'a' } }]) { const { r, calls } = await own({ ...o, headers: { cookie, 'content-type': 'application/json' } }); assert.equal(r.code, 401); assert.equal(calls.length, 0); }
  assert.ok(good('session', sign('session', 1000))); assert.equal((await own({ method: 'POST', body: { action: 'login', token: sign('session', 1000) } })).r.code, 401);
  const { r } = await own({ method: 'POST', body: { action: 'login', token: sign('link', 1000) } }); assert.match(r.h['Set-Cookie'], /HttpOnly; Secure; SameSite=Strict/);
});
test('sign-in link goes only to the owners, and not twice in a row', async () => {
  let x = await own({ method: 'POST', body: { action: 'link', to: 'evil@x.com' } }); const m = JSON.parse(x.calls.at(-1)[1].body); assert.deepEqual(m.to, ['a@x.com', 'b@x.com']); assert.match(m.html, /https:\/\/www\.dfwbestdetails\.com\/owner#\d/);
  x = await own({ method: 'POST', body: { action: 'link' } }, () => [{ id: 1 }]); assert.equal(x.calls.length, 1);
});
test('a finished job is reported only when it came from an ad, without contact details', async () => {
  process.env.ZERNIO_API_KEY = 'replace-me'; assert.equal(await reportJob({ id: '1', amount: 249, click_id: 'gclid:abc' }), 'skipped');
  process.env.ZERNIO_API_KEY = 'k'.repeat(30); assert.equal(await reportJob({ id: '1', amount: 249, click_id: null }), 'skipped');
  let sent; globalThis.fetch = async (u, o) => { sent = o.body; return { ok: true }; }; assert.equal(await reportJob({ id: '1', amount: 249, click_id: 'gclid:a:b', name: 'Ana', phone: '972' }), 'sent'); assert.match(sent, /"gclid":"a:b"/); assert.doesNotMatch(sent, /Ana|972/);
});
test('events and lead source', async () => {
  let saved; globalThis.fetch = async (u, o) => { saved = JSON.parse(o.body); return { ok: true }; };
  let r = res(); await event({ method: 'POST', headers: {}, body: JSON.stringify({ name: 'visit', source: 'google', phone: '1' }) }, r); assert.equal(r.code, 204); assert.equal(saved.source, 'google'); assert.ok(!('phone' in saved));
  r = res(); await event({ method: 'POST', headers: {}, body: { name: 'other' } }, r); assert.equal(r.code, 400);
  const p = parse({ ...base, from: { source: 'google', medium: 'cpc', click: 'gclid:abc', landing: '/' } }); assert.equal(p.click_id, 'gclid:abc'); assert.equal(p.address_city, 'Plano'); assert.equal(parse({ ...base, from: { click: 'javascript:1' } }).click_id, null);
});

import { OFFERS, PAGES } from '../data/ads.mjs';
test('ad pages: hidden from search, prices say From, no claims that are not true', () => {
  const map = readFileSync('dist/sitemap.xml', 'utf8'); assert.ok(!map.includes('/ads/')); assert.ok(!readFileSync('dist/index.html', 'utf8').includes('/ads/'));
  for (const p of [...PAGES.map(x => x.path), 'thank-you']) { const h = readFileSync(`dist/ads/${p}.html`, 'utf8'); assert.match(h, /noindex,nofollow/); assert.doesNotMatch(h, /background.check|unsplash|steam|extraction|\{[A-Z_]+\}/i, p);
    const visible = h.replace(/data-p="[^"]*"/g, ''); for (const m of visible.matchAll(/(.{0,6})\$(\d+)/g)) if (m[2] !== '2') assert.match(m[1], /from $/i, p + ': ' + m[0]); }
  for (const o of Object.values(OFFERS)) assert.ok(NAMES[o.service]);
  assert.match(parse({ ...base, service: OFFERS.deep.service, vehicle: 'sedan', addons: OFFERS.deep.adds }).message, /from \$199\.97/);
});
