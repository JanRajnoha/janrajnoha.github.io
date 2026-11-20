import { useEffect, useState } from 'react';
import { getConsent, setConsent, onOpenCookieSettings } from '../consent.js';

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => getConsent() === null);
  const [closing, setClosing] = useState(false);

  useEffect(() => onOpenCookieSettings(() => {
    setClosing(false);
    setVisible(true);
  }), []);

  if (!visible) return null;

  const choose = (value) => {
    setConsent(value);
    setClosing(true);
    setTimeout(() => setVisible(false), 350);
  };

  return (
    <div
      className={`cookie-banner${closing ? ' cookie-banner--closing' : ''}`}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <p className="cookie-text mb-0">
        With your consent, this site uses Google Analytics cookies to measure
        visits and improve the site. Nothing is set until you click Accept.
        Data is processed by Google, possibly outside the EU. You can change
        your choice anytime via &ldquo;Cookie settings&rdquo; in the footer.
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn" onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className="cookie-btn" onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </div>
  );
}
