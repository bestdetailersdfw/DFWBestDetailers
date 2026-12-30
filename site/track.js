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
  // Google Ads: account tag and one label per action. Empty means that action is not sent to Google Ads.
  const GA = 'G-18PSG735KT', AW = 'AW-18666239101', LABEL = { booking_completed: 'iG7FCPuQyNgdEP3o4MRF', text_to_book_click: 'XBzKCNeMzNgdEP3o4MRF', phone_call_click: 'fxPuCPqhyNgdEP3o4MRF', quote_form_submit: 'HByeCJOjyNgdEP3o4MRF', booking_step_1_complete: 'teceCPuVzNgdEP3o4MRF' };
  const names = { lead: 'quote_form_submit', call_click: 'phone_call_click', text_click: 'text_to_book_click', step_1: 'booking_step_1_complete', book_start: 'begin_booking', book_schedule: 'booking_schedule', book_details: 'booking_details', plan_view: 'view_plan', gift_view: 'view_gift_cards' };
  if (live) { window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', GA, { allow_google_signals: false }); if (AW) gtag('config', AW, { allow_ad_personalization_signals: false }); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.append(s); }
  window.cameFrom = () => ({ source: v.source, medium: v.medium, campaign: v.campaign, click: v.click, landing: v.landing });
  window.track = (name, extra) => {
    if (!/^(call_click|text_click|lead)$/.test(name)) { if (v.done.includes(name)) return; v.done.push(name); put(sessionStorage, 'visit', v); }
    const event = name === 'lead' && extra?.lead_type === 'booking' ? 'booking_completed' : names[name];
    if (event) window.gtag?.('event', event, extra || {});
    if (AW && LABEL[event]) window.gtag?.('event', 'conversion', { send_to: `${AW}/${LABEL[event]}`, ...(extra?.value ? { value: extra.value, currency: 'USD' } : {}), ...(extra?.transaction_id ? { transaction_id: extra.transaction_id } : {}) });
    if (name !== 'lead') navigator.sendBeacon?.('/api/event', JSON.stringify({ name, visit: v.id, source: v.source, medium: v.medium, campaign: v.campaign, path: location.pathname, device: innerWidth < 760 ? 'phone' : 'computer', language: document.documentElement.lang }));
  };
  if (fresh) track('visit');
  const p = location.pathname.replace(/^\/es(?=\/|$)/, ''); if (p === '/maintenance-plan') track('plan_view'); if (p === '/gift-cards') track('gift_view');
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="tel:"],a[href^="sms:"]'); if (a) track(a.protocol === 'sms:' ? 'text_click' : 'call_click', { value: 50, currency: 'USD', link_location: a.dataset.at || 'site' }); });
})();

// Confirmation pages: show what was asked for, and count it once even if the page is reloaded
if (location.pathname.includes('/thank-you')) {
  let s; try { s = JSON.parse(sessionStorage.getItem('sent')); } catch { /* none */ }
  const box = document.querySelector('#asked');
  if (s?.rows?.length && s.kind === 'booking') { box.replaceChildren(...s.rows.map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), x = document.createElement('dd'); t.textContent = k; x.textContent = v; d.append(t, x); return d; })); box.hidden = false; }
  if (s && !s.counted) { window.track?.('lead', { lead_type: s.kind, transaction_id: s.key, ...(s.name ? { package_name: s.name } : {}), ...(s.value ? { value: s.value, currency: 'USD' } : {}) }); s.counted = true; try { sessionStorage.setItem('sent', JSON.stringify(s)); } catch { /* private mode */ } }
}
