import type { CookiePreferences } from './consent';
import { DEFAULT_COOKIE_PREFERENCES, readStoredConsent } from './consent';

type GtagCommand = 'js' | 'config' | 'event' | 'consent' | 'set';

interface WindowWithAnalytics extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: [GtagCommand, ...unknown[]]) => void;
}

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
const GA_SCRIPT_ID = 'rhinox-ga4-script';

let consentDefaultsInitialized = false;
let gaConfigured = false;
let analyticsAllowed = false;

export const isGaConfigured = (): boolean =>
  /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID) &&
  !/^G-X+$/i.test(GA_MEASUREMENT_ID);

function ensureDataLayer(): WindowWithAnalytics | null {
  if (typeof window === 'undefined') return null;
  const win = window as WindowWithAnalytics;
  win.dataLayer = win.dataLayer ?? [];
  if (typeof win.gtag !== 'function') {
    win.gtag = (...args: [GtagCommand, ...unknown[]]) => {
      win.dataLayer?.push(args);
    };
  }
  return win;
}

function toConsentSignals(preferences: CookiePreferences) {
  return {
    analytics_storage: preferences.analytics ? 'granted' : 'denied',
    ad_storage: preferences.marketing ? 'granted' : 'denied',
    ad_user_data: preferences.marketing ? 'granted' : 'denied',
    ad_personalization: preferences.marketing ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  } as const;
}

function clearGaCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const cookieNames = document.cookie
    .split(';')
    .map((entry) => entry.trim().split('=')[0])
    .filter((name) => name === '_gid' || name === '_gat' || name === '_ga' || name.startsWith('_ga_'));

  if (cookieNames.length === 0) return;

  const hostParts = window.location.hostname.split('.');
  const domainCandidates = [''];
  for (let i = 0; i < hostParts.length - 1; i += 1) {
    domainCandidates.push(`.${hostParts.slice(i).join('.')}`);
  }

  for (const name of cookieNames) {
    for (const domain of domainCandidates) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
    }
  }
}

function setGaDisabledFlag(win: WindowWithAnalytics, disabled: boolean): void {
  if (!isGaConfigured()) return;
  (win as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

function injectGaScriptAndConfigure(win: WindowWithAnalytics): void {
  if (!isGaConfigured() || typeof document === 'undefined') return;

  setGaDisabledFlag(win, false);

  if (!gaConfigured) {
    win.gtag?.('js', new Date());
    win.gtag?.('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true,
    });
    gaConfigured = true;
  }

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }
}

/**
 * Initializes Google Consent Mode v2 defaults (all non-essential denied)
 * and restores any saved consent decision before loading GA4.
 */
export function initConsentDefaults(): void {
  const win = ensureDataLayer();
  if (!win || consentDefaultsInitialized) return;

  win.gtag?.('consent', 'default', {
    ...toConsentSignals(DEFAULT_COOKIE_PREFERENCES),
    wait_for_update: 500,
  });
  consentDefaultsInitialized = true;

  const stored = readStoredConsent();
  if (stored) {
    syncConsentState(stored.preferences, false);
  }
}

/**
 * Applies updated cookie preferences to Consent Mode v2 and loads or disables GA4.
 */
export function syncConsentState(
  preferences: CookiePreferences,
  sendCurrentPageView = true,
): void {
  const win = ensureDataLayer();
  if (!win) return;

  if (!consentDefaultsInitialized) {
    win.gtag?.('consent', 'default', {
      ...toConsentSignals(DEFAULT_COOKIE_PREFERENCES),
      wait_for_update: 500,
    });
    consentDefaultsInitialized = true;
  }

  analyticsAllowed = preferences.analytics;
  win.gtag?.('consent', 'update', toConsentSignals(preferences));

  if (preferences.analytics) {
    injectGaScriptAndConfigure(win);
    if (sendCurrentPageView) {
      trackPageView(window.location.pathname, document.title);
    }
  } else {
    setGaDisabledFlag(win, true);
    clearGaCookies();
  }
}

/**
 * Sends a GA4 SPA page_view event when analytics consent is granted and GA4 is configured.
 */
export function trackPageView(path: string, title?: string): void {
  if (!analyticsAllowed || !isGaConfigured() || typeof window === 'undefined') {
    return;
  }
  const win = ensureDataLayer();
  win?.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: title ?? document.title,
    page_location: window.location.href,
  });
}
