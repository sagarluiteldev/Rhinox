import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FC,
  type ReactNode,
} from 'react';
import {
  DEFAULT_COOKIE_PREFERENCES,
  Link,
  readStoredConsent,
  syncConsentState,
  writeStoredConsent,
  type CookiePreferences,
  type StoredConsent,
} from '@/utils';

interface CookieConsentContextValue {
  consent: StoredConsent | null;
  openPreferences: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue>({
  consent: null,
  openPreferences: () => {},
});

export function useCookieConsent(): CookieConsentContextValue {
  return useContext(CookieConsentContext);
}

export const CookieConsentProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<StoredConsent | null>(() => readStoredConsent());
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<CookiePreferences>(() =>
    readStoredConsent()?.preferences ?? DEFAULT_COOKIE_PREFERENCES,
  );

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();
  const analyticsToggleId = useId();
  const marketingToggleId = useId();

  const applyAndPersist = useCallback((nextPreferences: CookiePreferences) => {
    const saved = writeStoredConsent(nextPreferences);
    setConsent(saved);
    setDraft(saved.preferences);
    syncConsentState(saved.preferences, true);
    setModalOpen(false);
  }, []);

  const handleAcceptAll = useCallback(() => {
    applyAndPersist({ necessary: true, analytics: true, marketing: true });
  }, [applyAndPersist]);

  const handleRejectAll = useCallback(() => {
    applyAndPersist({ necessary: true, analytics: false, marketing: false });
  }, [applyAndPersist]);

  const handleSavePreferences = useCallback(() => {
    applyAndPersist(draft);
  }, [applyAndPersist, draft]);

  const openPreferences = useCallback(() => {
    const latest = readStoredConsent()?.preferences ?? DEFAULT_COOKIE_PREFERENCES;
    setDraft(latest);
    setModalOpen(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setModalOpen(false);
    };

    dialog.addEventListener('close', handleClose);

    // Progressive light-dismiss fallback for browsers without native closedby="any" (e.g. Safari)
    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let cleanupOutside: (() => void) | undefined;

    if (!supportsClosedBy) {
      let pressedOutside = false;
      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      const onPointerDown = (event: PointerEvent) => {
        pressedOutside = dialog.open && isOutside(event);
      };

      const onPointerUp = (event: PointerEvent) => {
        if (pressedOutside && dialog.open && isOutside(event)) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupOutside?.();
    };
  }, []);

  const showBanner = consent === null && !modalOpen;

  return (
    <CookieConsentContext.Provider value={{ consent, openPreferences }}>
      {children}

      {showBanner ? (
        <aside className="cookie-banner" aria-label="Cookie consent">
          <div className="cookie-banner-header">
            <span className="cookie-banner-badge">
              <span className="cookie-banner-dot" aria-hidden="true" />
              Cookie Preferences
            </span>
          </div>

          <p className="cookie-banner-copy">
            We use essential cookies to keep this site reliable and optional analytics cookies
            (GA4) to understand how visitors explore our work. Read our{' '}
            <Link to="/privacy-policy" className="cookie-banner-link">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="cookie-banner-actions">
            <button
              type="button"
              className="cookie-btn cookie-btn--ghost"
              onClick={openPreferences}
            >
              Customize
            </button>
            <div className="cookie-banner-decision-group">
              <button
                type="button"
                className="cookie-btn cookie-btn--secondary"
                onClick={handleRejectAll}
              >
                Reject All
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      <dialog
        ref={dialogRef}
        className="cookie-dialog"
        aria-labelledby={titleId}
        aria-describedby={descId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="cookie-dialog-surface">
          <div className="cookie-dialog-header">
            <div>
              <p className="cookie-dialog-kicker">(Privacy &amp; Cookies)</p>
              <h1 id={titleId} className="cookie-dialog-title">
                Cookie Settings
              </h1>
            </div>
            <button
              type="button"
              className="cookie-dialog-close"
              onClick={() => setModalOpen(false)}
              aria-label="Close cookie settings"
              autoFocus
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <p id={descId} className="cookie-dialog-intro">
            Manage your privacy preferences for RhinoxLabs. Optional analytics and marketing
            scripts remain blocked until you explicitly opt in. You can update your choices at any
            time from the footer.
          </p>

          <div className="cookie-categories">
            <div className="cookie-category-card">
              <div className="cookie-category-top">
                <div>
                  <h2 className="cookie-category-title">Strictly Necessary</h2>
                  <p className="cookie-category-desc">
                    Stores your consent decision and supports core navigation and security. Cannot
                    be disabled.
                  </p>
                </div>
                <span className="cookie-status-pill">Always Active</span>
              </div>
            </div>

            <div className="cookie-category-card">
              <div className="cookie-category-top">
                <div>
                  <label htmlFor={analyticsToggleId} className="cookie-category-title">
                    Analytics (Google Analytics 4)
                  </label>
                  <p className="cookie-category-desc">
                    Measures page views and navigation patterns with Consent Mode v2 so we can
                    improve case studies and performance.
                  </p>
                </div>
                <input
                  id={analyticsToggleId}
                  type="checkbox"
                  role="switch"
                  className="cookie-switch"
                  checked={draft.analytics}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, analytics: e.target.checked }))
                  }
                />
              </div>
            </div>

            <div className="cookie-category-card">
              <div className="cookie-category-top">
                <div>
                  <label htmlFor={marketingToggleId} className="cookie-category-title">
                    Marketing &amp; Personalization
                  </label>
                  <p className="cookie-category-desc">
                    Controls advertising measurement and personalization signals in Google Consent
                    Mode v2 if campaign tags are enabled.
                  </p>
                </div>
                <input
                  id={marketingToggleId}
                  type="checkbox"
                  role="switch"
                  className="cookie-switch"
                  checked={draft.marketing}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, marketing: e.target.checked }))
                  }
                />
              </div>
            </div>
          </div>

          <div className="cookie-dialog-footer">
            <button
              type="button"
              className="cookie-btn cookie-btn--secondary-dark"
              onClick={handleRejectAll}
            >
              Reject All
            </button>
            <div className="cookie-dialog-save-group">
              <button
                type="button"
                className="cookie-btn cookie-btn--outline-dark"
                onClick={handleSavePreferences}
              >
                Save Preferences
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </CookieConsentContext.Provider>
  );
};
