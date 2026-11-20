// Cookie consent + Google Analytics loader.
//
// Google Analytics is NOT loaded, and no request goes to Google, until the
// visitor explicitly clicks "Accept". The choice is kept in localStorage
// (strictly necessary storage, exempt from consent) and can be changed at any
// time via "Cookie settings" in the footer.

const GA_ID        = 'G-87VLD5FYRB';
const STORAGE_KEY  = 'cookie-consent';      // 'granted' | 'denied'
const LEGACY_KEY   = 'cookies-accepted';    // old "Got it" flag, not valid consent
const OPEN_EVENT   = 'open-cookie-settings';

let analyticsLoaded = false;

export function getConsent() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch { /* storage blocked: choice applies to this page view only */ }

  if (value === 'granted') loadAnalytics();
  else disableAnalytics();
}

export function initConsent() {
  try { localStorage.removeItem(LEGACY_KEY); } catch { /* ignore */ }
  if (getConsent() === 'granted') loadAnalytics();
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(handler) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}

function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Consent covers analytics only, so keep Google's advertising features off
  // (no DoubleClick / audience requests, no ad personalisation).
  window.gtag('config', GA_ID, {
    allow_google_signals:             false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src   = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function disableAnalytics() {
  // Stops an already-loaded GA instance from sending anything further.
  window[`ga-disable-${GA_ID}`] = true;
  deleteAnalyticsCookies();
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map(c => c.split('=')[0].trim())
    .filter(n => n === '_ga' || n.startsWith('_ga_') || n === '_gid' || n === '_gat');

  // GA sets its cookies on the top-most domain it can, so try every level.
  const parts   = location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i++) {
    domains.push(parts.slice(i).join('.'), '.' + parts.slice(i).join('.'));
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie =
        `${name}=; Max-Age=0; path=/` + (domain ? `; domain=${domain}` : '');
    }
  }
}
