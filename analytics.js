(() => {
  'use strict';
  const measurementId = 'G-FTZPWFB52F';
  const consentKey = 'owlsync-analytics-consent-v1';
  const pageLocation = 'https://owlsync.in/';
  const isProduction = location.protocol === 'https:' && ['owlsync.in', 'www.owlsync.in'].includes(location.hostname);
  const dialog = document.getElementById('analytics-consent');
  const allow = document.getElementById('analytics-allow');
  const decline = document.getElementById('analytics-decline');
  const manage = document.getElementById('analytics-manage');
  if (!dialog || !allow || !decline || !manage || !isProduction) return;
  let active = false;
  const read = () => {
    try {
      const value = localStorage.getItem(consentKey);
      return value === 'granted' || value === 'denied' ? value : null;
    } catch (_) { return null; }
  };
  function persist(value) {
    try { localStorage.setItem(consentKey, value); return read() === value; }
    catch (_) { return false; }
  }
  function referrerOrigin() {
    try {
      const url = new URL(document.referrer);
      if (url.protocol === 'https:' && ['www.producthunt.com', 'producthunt.com', 'www.linkedin.com', 'linkedin.com', 'www.google.com', 'google.com', 'owlsync.in', 'www.owlsync.in'].includes(url.hostname)) return url.origin + '/';
    } catch (_) { /* no referrer */ }
    return '';
  }
  function hide() { dialog.hidden = true; manage.setAttribute('aria-expanded', 'false'); }
  function show(focus = false) {
    dialog.hidden = false;
    manage.setAttribute('aria-expanded', 'true');
    if (focus) allow.focus();
  }
  function enable() {
    if (active || read() !== 'granted') return;
    active = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('consent', 'update', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('set', {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: pageLocation, page_referrer: referrerOrigin()
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, page_location: pageLocation,
      page_referrer: referrerOrigin(), page_title: 'OwlSync'
    });
    window.gtag('event', 'page_view', { page_location: pageLocation, page_title: 'OwlSync' });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
  function clearAnalyticsCookies() {
    try {
      document.cookie.split(';').forEach(item => {
        const name = item.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) return;
        for (const domain of ['', '; domain=owlsync.in', '; domain=www.owlsync.in']) {
          document.cookie = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT' + domain + '; SameSite=Lax; Secure';
        }
      });
    } catch (_) { /* no storage access */ }
  }
  allow.addEventListener('click', () => {
    if (persist('granted')) { enable(); hide(); }
  });
  decline.addEventListener('click', () => {
    if (!persist('denied')) {
      window['ga-disable-' + measurementId] = true;
      active = false;
      clearAnalyticsCookies();
      hide();
      return;
    }
    const previouslyActive = active;
    active = false;
    window['ga-disable-' + measurementId] = true;
    clearAnalyticsCookies();
    hide();
    // Reload after revocation to remove the loaded tag. No Google tag is loaded on a denied visit.
    if (previouslyActive) location.reload();
  });
  manage.hidden = false;
  manage.addEventListener('click', () => show(true));
  document.addEventListener('click', event => {
    if (!active || read() !== 'granted') return;
    const link = event.target instanceof Element && event.target.closest('a[download]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const match = /^downloads\/OwlSync_Replay_v[\d.]+_(SMS|MANUAL)\.apk$/.exec(href);
    if (!match) return;
    window.gtag('event', 'apk_download_click', {
      edition: match[1].toLowerCase(), page_location: pageLocation,
    });
  });
  window['ga-disable-' + measurementId] = true;
  if (read() === 'granted') enable();
  else if (read() === null) show();
})();
