// Private owner page. Sign-in is a link emailed only to LEAD_EMAILS; there is no password.
import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto';
export const STATUS = ['new', 'contacted', 'booked', 'done', 'lost', 'test'];
const SITE = 'https://www.dfwbestdetails.com', ZERNIO_PROFILE = '6b34721101a1da56d38e4da0';
const mac = s => createHmac('sha256', 'owner page v1:' + process.env.SUPABASE_SERVICE_ROLE_KEY).update(s).digest('base64url');
export const sign = (kind, ms) => { const exp = Date.now() + ms; return `${exp}.${mac(`${kind}.${exp}`)}`; };
export const good = (kind, token) => { const [exp, sig] = String(token || '').split('.'); if (!sig || !(+exp > Date.now())) return false; const a = Buffer.from(sig), b = Buffer.from(mac(`${kind}.${exp}`)); return a.length === b.length && timingSafeEqual(a, b); };
const line = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);
const money = v => { if (v === '' || v == null) return null; const n = Number(v); return Number.isFinite(n) && n >= 0 && n < 100000 ? Math.round(n * 100) / 100 : NaN; };
const db = async (path, o = {}) => { const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: sk } = process.env; const r = await fetch(`${url}/rest/v1/${path}`, { ...o, signal: AbortSignal.timeout(9000), headers: { 'Content-Type': 'application/json', apikey: sk, Authorization: `Bearer ${sk}`, ...o.headers }, body: o.body && JSON.stringify(o.body) }); if (!r.ok) throw new Error('DB ' + r.status); return r.status === 204 || r.status === 201 && !o.back ? null : r.json(); };

// A finished job that began with an ad click is reported back to the ad account through Zernio: click ID and amount only.
export async function reportJob(lead) {
  const key = process.env.ZERNIO_API_KEY || '', [id, val] = String(lead.click_id || '').split(/:(.*)/s);
  if (key.length < 20 || !val || !(lead.amount > 0)) return 'skipped';
  try {
    const r = await fetch('https://api.zernio.com/v2/tracking/events', { method: 'POST', signal: AbortSignal.timeout(8000), headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, 'Idempotency-Key': `job_${lead.id}` }, body: JSON.stringify({ profileId: ZERNIO_PROFILE, events: [{ eventName: 'Purchase', eventTime: Math.floor(Date.now() / 1000), eventId: `job_${lead.id}`, value: Number(lead.amount), currency: 'USD', actionSource: 'web', user: { clickIds: { [id]: val } } }] }) });
    if (!r.ok) console.error('ZERNIO_FAILED', r.status); return r.ok ? 'sent' : 'failed';
  } catch (e) { console.error('ZERNIO_FAILED', e.name); return 'failed'; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const cookie = /(?:^|;\s*)owner=([^;]+)/.exec(req.headers.cookie || '')?.[1], inside = good('session', cookie);
  try {
    if (req.method === 'GET') {
      if (!inside) return res.status(401).json({ error: 'sign in' });
      const since = new Date(Date.now() - 400 * 864e5).toISOString();
      const [leads, events, spend] = await Promise.all([db(`booking_requests?select=id,created_at,name,phone,service,request_type,vehicle,address_city,preferred_date,message,status,source,medium,campaign,amount&created_at=gte.${since}&order=created_at.desc&limit=1000`), db('rpc/owner_events', { method: 'POST', back: true, body: { since } }), db('ad_spend?select=month,channel,amount&order=month.desc')]);
      return res.status(200).json({ leads, events, spend, zernio: (process.env.ZERNIO_API_KEY || '').length >= 20 });
    }
    if (req.method !== 'POST' || !/^application\/json/.test(req.headers['content-type'] || '')) return res.status(405).json({ error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (b.action === 'link') {
      const { RESEND_API_KEY: rk, LEAD_EMAILS, RESEND_FROM } = process.env, ago = new Date(Date.now() - 120000).toISOString();
      if ((await db(`site_events?select=id&name=eq.owner_link&created_at=gte.${ago}&limit=1`)).length) return res.status(200).json({ ok: true });
      await db('site_events', { method: 'POST', body: { name: 'owner_link' } });
      const r = await fetch('https://api.resend.com/emails', { method: 'POST', signal: AbortSignal.timeout(8000), headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${rk}` }, body: JSON.stringify({ from: RESEND_FROM || 'DFW Best Details <quotes@dfwbestdetails.com>', to: String(LEAD_EMAILS || '').split(',').map(s => s.trim()).filter(Boolean), subject: 'Your sign-in link for the owner page', html: `<p>Open your DFW Best Details numbers:</p><p><a href="${SITE}/owner#${sign('link', 900000)}">Sign in to the owner page</a></p><p>The link works for 15 minutes. If you did not ask for it, ignore this email and do not forward it.</p>` }) });
      if (!r.ok) { console.error('OWNER_LINK_FAILED', r.status); return res.status(502).json({ error: 'email' }); }
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'login') { if (!good('link', b.token)) return res.status(401).json({ error: 'expired' }); res.setHeader('Set-Cookie', `owner=${sign('session', 30 * 864e5)}; Path=/api/owner; Max-Age=2592000; HttpOnly; Secure; SameSite=Strict`); return res.status(200).json({ ok: true }); }
    if (!inside) return res.status(401).json({ error: 'sign in' });
    if (b.action === 'logout') { res.setHeader('Set-Cookie', 'owner=; Path=/api/owner; Max-Age=0; HttpOnly; Secure; SameSite=Strict'); return res.status(200).json({ ok: true }); }
    const amount = money(b.amount); if (Number.isNaN(amount)) return res.status(400).json({ error: 'amount' });
    if (b.action === 'update') {
      if (!/^[0-9a-f-]{36}$/.test(b.id) || !STATUS.includes(b.status)) return res.status(400).json({ error: 'invalid' });
      const [lead] = await db(`booking_requests?id=eq.${b.id}&select=id,status,amount,click_id`, { method: 'PATCH', back: true, headers: { Prefer: 'return=representation' }, body: { status: b.status, amount } });
      if (!lead) return res.status(404).json({ error: 'missing' });
      return res.status(200).json({ ok: true, ad: lead.status === 'done' ? await reportJob(lead) : 'skipped' });
    }
    if (b.action === 'add') {
      const name = line(b.name, 100), service = line(b.service, 80); if (!name || !service || !STATUS.includes(b.status)) return res.status(400).json({ error: 'invalid' });
      await db('booking_requests', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: { name, phone: line(b.phone, 25), service, request_type: 'phone', address_city: line(b.city, 60) || null, status: b.status, amount, language: 'en', source: line(b.channel, 60), medium: 'manual', idempotency_key: randomUUID() } });
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'spend') {
      if (!/^\d{4}-\d{2}$/.test(b.month) || !line(b.channel, 60) || amount == null) return res.status(400).json({ error: 'invalid' });
      await db('ad_spend?on_conflict=month,channel', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: { month: b.month + '-01', channel: line(b.channel, 60), amount } });
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: 'invalid' });
  } catch (e) { console.error('OWNER_FAILED', e.message); return res.status(502).json({ error: 'try again' }); }
}
