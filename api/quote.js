// Vercel serverless function: receives quote/booking requests from quote.html,
// stores them in Supabase (quote_requests) and emails the business.
// Required environment variables (set in Vercel, never in the browser):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY
// Optional: RESEND_FROM (default: quotes@dfwbestdetails.com — must be a
// verified sender domain in Resend before delivery works).
// Notification recipients (set by the business owner):
const RECIPIENTS = ['ayerena401@gmail.com', 'bestdetailersdfw@gmail.com'];

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid request' });
    }
  }
  body = body || {};

  // Honeypot: bots that fill the hidden field get a fake success.
  if (body.company) {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const service = String(body.service || '').trim();
  const email = String(body.email || '').trim();
  if (!name || !phone || !service) {
    return res.status(400).json({ error: 'Name, phone, and service are required.' });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const record = {
    name,
    phone,
    email: email || null,
    service,
    request_type: String(body.request_type || 'quote'),
    vehicle: String(body.vehicle || '').trim() || null,
    address: String(body.address || '').trim() || null,
    preferred_date: String(body.preferred_date || '').trim() || null,
    preferred_time: String(body.preferred_time || '').trim() || null,
    message: String(body.message || '').trim() || null,
    status: 'new',
  };

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  if (!supabaseUrl || !supabaseKey || !resendKey) {
    return res.status(500).json({ error: 'Form delivery is not configured yet.' });
  }

  const errors = [];

  // 1. Store in Supabase.
  try {
    const response = await fetch(supabaseUrl.replace(/\/$/, '') + '/rest/v1/quote_requests', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: 'Bearer ' + supabaseKey,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(record),
    });
    if (!response.ok) {
      errors.push('database: ' + response.status);
    }
  } catch (e) {
    errors.push('database: ' + e.message);
  }

  // 2. Email both recipients via Resend.
  const rows = [
    ['Request', record.request_type === 'booking' ? 'Book a detail' : 'Get a custom quote'],
    ['Name', record.name],
    ['Phone', record.phone],
    ['Email', record.email || '—'],
    ['Service', record.service],
    ['Vehicle', record.vehicle || '—'],
    ['Where', record.address || '—'],
    ['Preferred date', record.preferred_date || '—'],
    ['Preferred time', record.preferred_time || '—'],
    ['Message', record.message || '—'],
  ];
  if (String(body.language || '').toLowerCase() === 'es') {
    rows.splice(1, 0, ['Language', 'Spanish (submission in Spanish)']);
  }
  const htmlRows = rows.map(function (row) {
    return '<tr><td><strong>' + escapeHtml(row[0]) + '</strong></td><td>' + escapeHtml(row[1]) + '</td></tr>';
  }).join('');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + resendKey,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'DFW Best Details <quotes@dfwbestdetails.com>',
        to: RECIPIENTS,
        subject: 'New ' + (record.request_type === 'booking' ? 'booking' : 'quote') + ' request — ' + record.service + ' — ' + record.name,
        html: '<h2>New website request</h2><table cellpadding="6">' + htmlRows + '</table>',
        text: rows.map(function (row) { return row[0] + ': ' + row[1]; }).join('\n'),
      }),
    });
    if (!response.ok) {
      errors.push('email: ' + response.status);
    }
  } catch (e) {
    errors.push('email: ' + e.message);
  }

  if (errors.length === 2) {
    return res.status(500).json({ error: 'Could not save or send this request. Please call instead.' });
  }
  return res.status(200).json({ ok: true, warnings: errors });
};
