// Receives quote, gift card and contact requests. Saves to Supabase, then emails the owners.
// Env (Vercel): SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, LEAD_EMAILS, optional RESEND_FROM.
import { SIZES, TIMES, PLAN, fits, money } from '../data/prices.mjs';
export const NAMES = { full: 'Interior + Exterior (Full Detail)', interior: 'Interior Detail', deep: 'Deep Interior Detail', exterior: 'Exterior Detail', ceramic: 'Ceramic Coating', fleet: 'Fleet and Dealership', ...Object.fromEntries(PLAN.options.map(x => [x.key, `Maintenance Plan: ${x.name[0]}`])), bio: 'Bio Cleaning', odor: 'Car Odor Treatment (from $150)', mold: 'Mildew and Mold Cleanup (from $150)', unsure: 'Not sure yet', 'gift-deep-interior': 'Gift card: Deep Interior Detail (from $199)', 'gift-full': 'Gift card: Full Detail (from $250)', 'gift-ceramic': 'Gift card: Ceramic Coating (from $945)' };
// Add-ons that fit the service. The price is worked out here: one sent by the browser is never trusted.
const picked = (service, keys) => fits(service).flatMap(g => g.items).filter(([k]) => keys.includes(k));
export const extras = (service, keys) => picked(service, keys).map(([, n, a, b]) => `${n[0]} ($${a}${b > a ? ` to $${b}` : ''})`);
export const estimate = (service, size, keys) => {
  const a = picked(service, keys), lo = a.reduce((t, x) => t + x[2], 0), hi = a.reduce((t, x) => t + x[3], 0), b = SIZES.find(z => z.key === size)?.[service]?.[0];
  return !b ? null : hi > lo ? `${money(b + lo)} to ${money(b + hi)}` : `from ${money(b + lo)}`;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const line = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);
const hits = new Map();
const limited = ip => { const now = Date.now(), a = (hits.get(ip) || []).filter(x => now - x < 600000); a.push(now); hits.set(ip, a); if (hits.size > 5000) hits.clear(); return a.length > 6; };

export function parse(b) {
  const kind = ['quote', 'gift_card', 'contact'].includes(b.kind) ? b.kind : null;
  const name = line(b.name, 100), phone = line(b.phone, 25), digits = phone.replace(/\D/g, '');
  if (!kind || !name || digits.length < 10 || digits.length > 15) return null;
  const gift = kind === 'gift_card', service = kind === 'contact' ? 'Contact message' : Object.hasOwn(NAMES, b.service) && b.service.startsWith('gift-') === gift ? NAMES[b.service] : null;
  if (!service) return null;
  const recipient = line(b.recipient, 60), message = line(b.message, 500), city = line(b.city, 60), happened = line(b.happened, 150), email = line(b.email, 120);
  if ((gift && !recipient) || (kind === 'contact' && !message) || (kind === 'quote' && !city)) return null;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const size = SIZES.find(z => z.key === b.vehicle), keys = kind === 'quote' && Array.isArray(b.addons) ? b.addons.slice(0, 20) : [], adds = extras(b.service, keys), est = kind === 'quote' && size ? estimate(b.service, size.key, keys) : null, time = kind === 'quote' ? TIMES.find(x => x.key === b.time) : null, street = line(b.street, 120), zip = [line(b.state, 20), line(b.zip, 10)].filter(Boolean).join(' '), promo = kind === 'quote' ? line(b.promo, 30) : '';
  const plan = kind === 'quote' && PLAN.options.find(x => x.key === b.service); if (plan && !b.agree) return null;
  const f = kind && b.from && typeof b.from === 'object' ? b.from : {};
  return {
    source: line(f.source, 80) || null, medium: line(f.medium, 80) || null, campaign: line(f.campaign, 80) || null, click_id: /^(gclid|gbraid|wbraid|fbclid|msclkid):/.test(f.click) ? line(f.click, 320) : null, landing: line(f.landing, 120) || null, address_city: city || null, address_zip: line(b.zip, 10) || null,
    name, phone, email: email || null, service, request_type: kind,
    vehicle: kind === 'quote' ? [size?.name[0], line(b.model, 80)].filter(Boolean).join(', ') || null : null,
    address: [street, city, zip].filter(Boolean).join(', ') || null, preferred_date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : null,
    message: [plan && `$${PLAN.price} per visit, ${plan.visits} visits, 1-year commitment`, est && `Estimate shown: ${est}`, adds.length && `Add-ons: ${adds.join(', ')}`, time && `Arrival: ${time.name[0]}, ${time.hours}`, promo && `Promo code: ${promo}`, gift && `For: ${recipient}`, happened && `Spill: ${happened}`, message, plan && 'Checked: understands the 1-year commitment', kind === 'quote' && b.agree && 'Agreed to terms and to texts or calls about this booking'].filter(Boolean).join(' | ') || null,
    status: 'new', language: b.language === 'es' ? 'es' : 'en', idempotency_key: line(b.key, 80) || null,
  };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  let b; try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { /* handled below */ }
  if (!b || typeof b !== 'object') return res.status(400).json({ error: 'invalid' });
  if (b.company) return res.status(200).json({ ok: true }); // spam trap
  const rec = parse(b); if (!rec) return res.status(400).json({ error: 'invalid' });
  if (limited(String(req.headers['x-forwarded-for'] || '').split(',')[0])) return res.status(429).json({ error: 'busy' });
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: sk, RESEND_API_KEY: rk, LEAD_EMAILS, RESEND_FROM } = process.env;
  let saved = false, sent = false;
  try {
    const r = await fetch(`${url}/rest/v1/booking_requests`, { method: 'POST', signal: AbortSignal.timeout(8000), headers: { 'Content-Type': 'application/json', apikey: sk, Authorization: `Bearer ${sk}`, Prefer: 'return=minimal' }, body: JSON.stringify(rec) });
    if (r.status === 409) return res.status(200).json({ ok: true }); // same form sent twice
    saved = r.ok; if (!r.ok) console.error('LEAD_SAVE_FAILED', r.status);
  } catch (e) { console.error('LEAD_SAVE_FAILED', e.name); }
  try {
    const rows = [['Type', rec.request_type.replace('_', ' ')], ['Service', rec.service], ['Name', rec.name], ['Phone', rec.phone], ['Email', rec.email], ['Vehicle', rec.vehicle], ['Address', rec.address], ['Date', rec.preferred_date], ['Notes', rec.message], ['Came from', [rec.source, rec.medium, rec.campaign].filter(Boolean).join(' / ')], ['Language', rec.language === 'es' ? 'Spanish' : 'English'], ['Saved to database', saved ? 'Yes' : 'NO, keep this email']].filter(r => r[1]);
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', signal: AbortSignal.timeout(8000), headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${rk}` }, body: JSON.stringify({ from: RESEND_FROM || 'DFW Best Details <quotes@dfwbestdetails.com>', to: String(LEAD_EMAILS || '').split(',').map(s => s.trim()).filter(Boolean), subject: `New lead: ${rec.service}, ${rec.name}`, html: `<h2>New website lead</h2><table cellpadding="6">${rows.map(([a, v]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>` }) });
    sent = r.ok; if (!r.ok) console.error('LEAD_EMAIL_FAILED', r.status);
  } catch (e) { console.error('LEAD_EMAIL_FAILED', e.name); }
  return saved || sent ? res.status(200).json({ ok: true }) : res.status(502).json({ error: 'delivery' });
}
