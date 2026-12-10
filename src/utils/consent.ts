export const CONSENT_STORAGE_KEY = 'rhinox_cookie_consent';
export const CONSENT_VERSION = 1;

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsent {
  version: number;
  updatedAt: string;
  preferences: CookiePreferences;
}

export const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

/**
 * Safely reads persisted cookie consent preferences from localStorage.
 * Returns null if no valid decision for the current consent version is stored.
 */
export function readStoredConsent(): StoredConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent> | null;
    if (
      !parsed ||
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.updatedAt !== 'string' ||
      !parsed.preferences ||
      typeof parsed.preferences.analytics !== 'boolean' ||
      typeof parsed.preferences.marketing !== 'boolean'
    ) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      updatedAt: parsed.updatedAt,
      preferences: {
        necessary: true,
        analytics: parsed.preferences.analytics,
        marketing: parsed.preferences.marketing,
      },
    };
  } catch {
    return null;
  }
}

/**
 * Persists user cookie preferences to localStorage.
 */
export function writeStoredConsent(preferences: CookiePreferences): StoredConsent {
  const record: StoredConsent = {
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    preferences: {
      necessary: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
    },
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota or private-browsing write errors
    }
  }

  return record;
}
