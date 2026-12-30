// Where a visitor came from, and the few actions that matter to the business. No names or phone numbers are sent here.
(() => {
  const get = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } }, put = (s, k, v) => { try { s.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
  const live = /(^|\.)dfwbestdetails\.com$/.test(location.hostname), local = location.hostname === '127.0.0.1';
  const off = navigator.globalPrivacyControl || !(live || local) || /bot|crawl|spider|lighthouse|headless/i.test(navigator.userAgent) || get(localStorage, 'dfw-owner');
  window.track = () => {}; window.cameFrom = () => undefined; if (off) return;
  const q = new URLSearchParams(location.search), u = k => (q.get(k) || '').slice(0, 80);
  const read = () => {
    const id = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'].find(k => q.get(k)), click = id ? id + ':' + q.get(id).slice(0, 300) : '';
    let host = ''; try { host = new URL(document.referrer).hostname.replace(/^(www|m|l|lm)\./, ''); } catch { /* none */ } if (host === location.hostname.replace(/^www\./, '')) host = '';
    const [source, medium] = q.get('utm_source') ? [u('utm_source').toLowerCase(), u('utm_medium').toLowerCase()]
      : /^(gclid|gbraid|wbraid)$/.test(id) ? ['google', 'cpc'] : id === 'msclkid' ? ['bing', 'cpc'] : id === 'fbclid' ? ['facebook', 'social']
      : !host ? ['direct', 'none'] : /(^|\.)(google|bing|yahoo|duckduckgo|ecosia)\./.test(host) ? [host.match(/google|bing|yahoo|duckduckgo|ecosia/)[0], 'organic']
      : /chatgpt|openai|perplexity|claude|gemini|copilot/.test(host) ? [host, 'ai'] : /facebook|instagram|nextdoor|tiktok|yelp/.test(host) ? [host.match(/facebook|instagram|nextdoor|tiktok|yelp/)[0], 'social'] : [host, 'referral'];
    return { source, medium, campaign: u('utm_campaign'), click, landing: location.pathname.slice(0, 120) };
  };
  let v = get(sessionStorage, 'visit'), fresh = !v; const now = read();
  if (!v || (now.source !== 'direct' && (now.click || q.get('utm_source')))) v = { ...now, id: v?.id || (crypto.randomUUID ? crypto.randomUUID() : String(Math.random())), done: v?.done || [] };
  // Someone who came from an ad and returns directly within 90 days still counts for that ad.
  const past = get(localStorage, 'dfw-from');
  if (v.source === 'direct' && past && Date.now() - past.at < 7776e6) v = { ...v, source: past.source, medium: past.medium, campaign: past.campaign, click: past.click };
  else if (v.source !== 'direct') put(localStorage, 'dfw-from', { source: v.source, medium: v.medium, campaign: v.campaign, click: v.click, at: Date.now() });
  put(sessionStorage, 'visit', v);
  // Google Ads: paste the conversion label from Google Ads (looks like 'AW-123456789/AbCdEfGh') to count bookings there directly.
  const GA = 'G-18PSG735KT', ADS = '', names = { lead: 'generate_lead', call_click: 'call_click', book_start: 'begin_booking', book_schedule: 'booking_schedule', book_details: 'booking_details', plan_view: 'view_plan', gift_view: 'view_gift_cards' };
  if (live) { window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', GA, { allow_google_signals: false }); if (ADS) gtag('config', ADS.split('/')[0]); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.append(s); }
  window.cameFrom = () => ({ source: v.source, medium: v.medium, campaign: v.campaign, click: v.click, landing: v.landing });
  window.track = (name, extra) => {
    if (name !== 'call_click' && name !== 'lead') { if (v.done.includes(name)) return; v.done.push(name); put(sessionStorage, 'visit', v); }
    if (names[name]) window.gtag?.('event', name === 'lead' && extra?.lead_type === 'booking' ? 'booking_request' : names[name], extra || {});
    if (ADS && name === 'lead' && extra?.lead_type === 'booking') window.gtag?.('event', 'conversion', { send_to: ADS, value: extra.value, currency: 'USD', transaction_id: extra.transaction_id });
    if (name !== 'lead') navigator.sendBeacon?.('/api/event', JSON.stringify({ name, visit: v.id, source: v.source, medium: v.medium, campaign: v.campaign, path: location.pathname, device: innerWidth < 760 ? 'phone' : 'computer', language: document.documentElement.lang }));
  };
  if (fresh) track('visit');
  const p = location.pathname.replace(/^\/es(?=\/|$)/, ''); if (p === '/maintenance-plan') track('plan_view'); if (p === '/gift-cards') track('gift_view');
  document.addEventListener('click', e => { if (e.target.closest('a[href^="tel:"]')) track('call_click'); });
})();
