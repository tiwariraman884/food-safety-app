import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

type ConsentValue = 'all' | 'essential' | 'rejected';

interface ConsentRecord {
  consent: ConsentValue;
  timestamp: string;
}

const CONSENT_STORAGE_KEY = 'site_cookie_consent_v1';
const ANALYTICS_SCRIPT_ATTR = 'data-consent-analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function readConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentRecord;
    if (!parsed?.consent || !parsed?.timestamp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeConsent(consent: ConsentValue): ConsentRecord {
  const record: ConsentRecord = {
    consent,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  return record;
}

function removeAnalyticsScripts(): void {
  const scripts = document.querySelectorAll(`script[${ANALYTICS_SCRIPT_ATTR}="ga"]`);
  scripts.forEach((script) => script.remove());
}

function applyConsent(consent: ConsentValue): void {
  document.documentElement.setAttribute('data-cookie-consent', consent);

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

  if (consent !== 'all') {
    if (gaId) {
      // Disable GA measurement dynamically for non-consented states.
      window[`ga-disable-${gaId}`] = true;
    }
    removeAnalyticsScripts();
  } else if (gaId) {
    window[`ga-disable-${gaId}`] = false;
    const alreadyLoaded = document.querySelector(`script[${ANALYTICS_SCRIPT_ATTR}="ga"]`);
    if (!alreadyLoaded) {
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      gaScript.setAttribute(ANALYTICS_SCRIPT_ATTR, 'ga');
      document.head.appendChild(gaScript);

      const initScript = document.createElement('script');
      initScript.setAttribute(ANALYTICS_SCRIPT_ATTR, 'ga');
      initScript.text = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', '${gaId}', { anonymize_ip: true });
      `;
      document.head.appendChild(initScript);
    }
  }

  window.dispatchEvent(
    new CustomEvent('consent:changed', {
      detail: {
        consent,
        timestamp: new Date().toISOString(),
      },
    }),
  );
}

export default function CookieConsentStrip() {
  const [isVisible, setIsVisible] = useState(false);
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (existing) {
      applyConsent(existing.consent);
      return;
    }

    setIsVisible(true);
    const frame = requestAnimationFrame(() => setIsEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const panelClass = useMemo(
    () =>
      `mx-auto max-w-7xl rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-xl sm:px-5 sm:py-4 transition-all duration-300 ${
        isEntered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`,
    [isEntered],
  );

  const handleSelection = (choice: ConsentValue) => {
    writeConsent(choice);
    applyConsent(choice);
    setIsEntered(false);
    window.setTimeout(() => setIsVisible(false), 220);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4">
      <div className={panelClass}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-sm leading-relaxed text-slate-700">
            We use cookies and process personal data to improve your experience. Please review our{' '}
            <Link to="/about#privacy" className="font-semibold text-slate-900 underline underline-offset-2">
              Privacy Policy
            </Link>
            ,{' '}
            <Link to="/about#cookies" className="font-semibold text-slate-900 underline underline-offset-2">
              Cookie Policy
            </Link>
            , and{' '}
            <Link to="/about#terms" className="font-semibold text-slate-900 underline underline-offset-2">
              Terms of Service
            </Link>
            .
          </div>

          <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 lg:w-auto">
            <Button onClick={() => handleSelection('all')} className="w-full bg-slate-900 text-white hover:bg-slate-800">
              Accept All
            </Button>
            <Button onClick={() => handleSelection('essential')} variant="outline" className="w-full">
              Only Essential
            </Button>
            <Button onClick={() => handleSelection('rejected')} variant="outline" className="w-full">
              Reject All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
