// ─── TRACKER UTILITY FOR APK SITE ────────────────────────────────
const BACKEND_URL = 'https://161-97-142-232.nip.io/apk';

// Read UTM params from URL
export const captureUTM = () => {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  utmKeys.forEach(k => {
    const v = params.get(k);
    if (v) sessionStorage.setItem(k, v);
  });
  if (params.get('fbclid')) sessionStorage.setItem('utm_source', 'facebook');
  if (params.get('gclid'))  sessionStorage.setItem('utm_source', 'google');
};

const getUTM = () => ({
  utm_source:   sessionStorage.getItem('utm_source')   || '',
  utm_medium:   sessionStorage.getItem('utm_medium')   || '',
  utm_campaign: sessionStorage.getItem('utm_campaign') || '',
});

// Track page view
export const trackPageView = (page = '/') => {
  captureUTM();
  const utm = getUTM();
  fetch(`${BACKEND_URL}/api/track/pageview`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page, referrer: document.referrer, ...utm }),
  }).catch(() => {});
};

// Track any event
export const trackEvent = (event: string, data: Record<string, unknown> = {}) => {
  const utm = getUTM();
  fetch(`${BACKEND_URL}/api/track/event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, page: window.location.pathname, ...utm, data }),
  }).catch(() => {});
};
