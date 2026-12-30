// Counts visits, call taps and booking steps. Holds no names, phone numbers or IP addresses.
export const EVENTS = ['visit', 'call_click', 'text_click', 'step_1', 'book_start', 'book_schedule', 'book_details', 'plan_view', 'gift_view'];
const line = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n) || null;
const hits = new Map();
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  let b; try { b = typeof req.body === 'object' && !Buffer.isBuffer(req.body) ? req.body : JSON.parse(String(req.body)); } catch { /* below */ }
  if (!b || !EVENTS.includes(b.name)) return res.status(400).json({ error: 'invalid' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], now = Date.now(), a = (hits.get(ip) || []).filter(x => now - x < 600000); a.push(now); hits.set(ip, a); if (hits.size > 5000) hits.clear();
  if (a.length > 60) return res.status(429).json({ error: 'busy' });
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: sk } = process.env;
  try {
    const r = await fetch(`${url}/rest/v1/site_events`, { method: 'POST', signal: AbortSignal.timeout(5000), headers: { 'Content-Type': 'application/json', apikey: sk, Authorization: `Bearer ${sk}`, Prefer: 'return=minimal' }, body: JSON.stringify({ name: b.name, visit: line(b.visit, 60), source: line(b.source, 80), medium: line(b.medium, 80), campaign: line(b.campaign, 80), path: line(b.path, 120), device: line(b.device, 20), language: line(b.language, 5) }) });
    if (!r.ok) console.error('EVENT_SAVE_FAILED', r.status);
  } catch (e) { console.error('EVENT_SAVE_FAILED', e.name); }
  return res.status(204).end();
}
