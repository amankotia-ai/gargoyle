import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Cookie, Shield, BarChart3, Megaphone, X } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Consent model                                                      */
/* ------------------------------------------------------------------ */
// Bump CONSENT_VERSION whenever your cookie policy/categories change —
// every visitor will be re-prompted, which the DPDP Act expects.
const CONSENT_VERSION = 1;
const STORAGE_KEY = 'gargoyle_cookie_consent';

export type ConsentCategory = 'necessary' | 'analytics' | 'marketing';
export type ConsentState = Record<ConsentCategory, boolean>;

type StoredConsent = ConsentState & { version: number; updatedAt: string };

// Privacy-first default: everything optional is OFF until the visitor opts in.
const DEFAULT_CONSENT: ConsentState = { necessary: true, analytics: false, marketing: false };

type ConsentContextValue = {
  consent: ConsentState;
  decided: boolean; // has the visitor made a choice at the current version?
  acceptAll: () => void;
  rejectAll: () => void;
  save: (next: Partial<ConsentState>) => void;
  openPreferences: () => void; // wire to a footer link so withdrawal is as easy as consent
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function readStored(): StoredConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.version !== CONSENT_VERSION) return null; // policy changed → re-prompt
    return parsed;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/*  Provider + hook                                                    */
/* ------------------------------------------------------------------ */
export function ConsentProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredConsent | null>(() => readStored());
  const [prefsOpen, setPrefsOpen] = useState(false);

  const consent: ConsentState = stored
    ? { necessary: true, analytics: stored.analytics, marketing: stored.marketing }
    : DEFAULT_CONSENT;
  const decided = stored !== null;

  const persist = useCallback((next: ConsentState) => {
    const record: StoredConsent = {
      ...next,
      necessary: true,
      version: CONSENT_VERSION,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      /* storage unavailable — consent simply won't persist */
    }
    setStored(record);
    // Tell the tracker loader (and any listeners) what was granted.
    window.dispatchEvent(new CustomEvent('gargoyle:consentchange', { detail: record }));
  }, []);

  const acceptAll = useCallback(() => {
    persist({ necessary: true, analytics: true, marketing: true });
    setPrefsOpen(false);
  }, [persist]);

  const rejectAll = useCallback(() => {
    persist({ necessary: true, analytics: false, marketing: false });
    setPrefsOpen(false);
  }, [persist]);

  const save = useCallback(
    (partial: Partial<ConsentState>) => {
      persist({ ...consent, ...partial, necessary: true });
      setPrefsOpen(false);
    },
    [consent, persist],
  );

  const openPreferences = useCallback(() => setPrefsOpen(true), []);

  // Re-apply a previously stored decision on load, so trackers the visitor
  // already allowed are (re)initialised. Nothing fires without prior consent.
  useEffect(() => {
    if (stored) {
      window.dispatchEvent(new CustomEvent('gargoyle:consentchange', { detail: stored }));
    }
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ConsentContext.Provider value={{ consent, decided, acceptAll, rejectAll, save, openPreferences }}>
      {children}
      {!decided && <ConsentBanner />}
      {prefsOpen && <PreferencesModal onClose={() => setPrefsOpen(false)} />}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used within <ConsentProvider>');
  return ctx;
}

/* ------------------------------------------------------------------ */
/*  Banner (non-modal, bottom)                                         */
/* ------------------------------------------------------------------ */
function ConsentBanner() {
  const { acceptAll, rejectAll, openPreferences } = useConsent();
  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6 font-sans"
    >
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#2A2D30]/10 bg-[#F1EEE6] shadow-[0_8px_40px_-12px_rgba(42,45,48,0.35)] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <Cookie strokeWidth={1.5} className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#2A2D30]" />
          <div className="flex-1">
            <h2 className="font-display text-2xl font-normal tracking-normal text-[#2A2D30] mb-2">
              Your privacy, your choice
            </h2>
            <p className="text-[14px] leading-relaxed text-[#2A2D30]/75">
              We use essential cookies to make this site work. With your consent we also use
              analytics and marketing cookies to understand what helps and to reach people like
              you. Nothing optional runs until you say so.{' '}
              <a href="/privacy" className="underline underline-offset-2 hover:text-[#2A2D30]">
                Read our privacy policy
              </a>
              .
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                onClick={acceptAll}
                className="rounded-full bg-[#2A2D30] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F1EEE6] transition-all duration-300 hover:bg-[#1a1c1e]"
              >
                Accept all
              </button>
              {/* Reject is given equal prominence — no dark patterns. */}
              <button
                onClick={rejectAll}
                className="rounded-full border border-[#2A2D30]/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2A2D30] transition-all duration-300 hover:border-[#2A2D30]/40"
              >
                Reject all
              </button>
              <button
                onClick={openPreferences}
                className="rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2A2D30]/70 underline underline-offset-4 transition-colors duration-300 hover:text-[#2A2D30]"
              >
                Manage preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Preferences modal (focus-trapped dialog)                           */
/* ------------------------------------------------------------------ */
const CATEGORY_META: Record<
  ConsentCategory,
  { label: string; desc: string; icon: ReactNode; locked?: boolean }
> = {
  necessary: {
    label: 'Strictly necessary',
    desc: 'Required for the site to function — security, navigation, and remembering this choice. Always on.',
    icon: <Shield strokeWidth={1.5} className="h-5 w-5" />,
    locked: true,
  },
  analytics: {
    label: 'Analytics',
    desc: 'Helps us understand which pages and content actually help, so we can improve. Aggregated and never sold.',
    icon: <BarChart3 strokeWidth={1.5} className="h-5 w-5" />,
  },
  marketing: {
    label: 'Marketing',
    desc: 'Lets us measure campaigns and show our work to people like you across other platforms.',
    icon: <Megaphone strokeWidth={1.5} className="h-5 w-5" />,
  },
};

function PreferencesModal({ onClose }: { onClose: () => void }) {
  const { consent, save, acceptAll, rejectAll } = useConsent();
  const [draft, setDraft] = useState<ConsentState>(consent);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Focus management + ESC + focus trap + scroll lock.
  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement;
    const node = dialogRef.current;
    const focusable = node?.querySelectorAll<HTMLElement>(
      'button, [href], input, [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && focusable && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center font-sans">
      <div
        className="absolute inset-0 bg-[#2A2D30]/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
        className="relative w-full max-w-lg rounded-3xl bg-[#F1EEE6] p-6 shadow-2xl sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="mb-6 flex items-start justify-between">
          <h2
            id="cookie-prefs-title"
            className="font-display text-3xl font-normal tracking-normal text-[#2A2D30]"
          >
            Cookie preferences
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cookie preferences"
            className="rounded-full p-2 text-[#2A2D30]/60 transition-colors hover:bg-[#2A2D30]/[0.06] hover:text-[#2A2D30]"
          >
            <X strokeWidth={1.5} className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          {(Object.keys(CATEGORY_META) as ConsentCategory[]).map((key) => {
            const meta = CATEGORY_META[key];
            const checked = key === 'necessary' ? true : draft[key];
            return (
              <div
                key={key}
                className="rounded-2xl border border-[#2A2D30]/[0.08] bg-[#F1EEE6]/60 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-[#2A2D30]">{meta.icon}</span>
                    <div>
                      <div className="text-[15px] font-medium text-[#2A2D30]">{meta.label}</div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#2A2D30]/70">
                        {meta.desc}
                      </p>
                    </div>
                  </div>
                  <Toggle
                    checked={checked}
                    disabled={meta.locked}
                    label={`${meta.label} cookies`}
                    onChange={(v) => setDraft((d) => ({ ...d, [key]: v }))}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => save(draft)}
            className="flex-1 rounded-full bg-[#2A2D30] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F1EEE6] transition-all duration-300 hover:bg-[#1a1c1e]"
          >
            Save preferences
          </button>
          <button
            onClick={acceptAll}
            className="flex-1 rounded-full border border-[#2A2D30]/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2A2D30] transition-all duration-300 hover:border-[#2A2D30]/40"
          >
            Accept all
          </button>
          <button
            onClick={rejectAll}
            className="flex-1 rounded-full border border-[#2A2D30]/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#2A2D30] transition-all duration-300 hover:border-[#2A2D30]/40"
          >
            Reject all
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Accessible toggle                                                  */
/* ------------------------------------------------------------------ */
function Toggle({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative h-7 w-12 flex-shrink-0 rounded-full transition-all duration-300 ${
        checked ? 'bg-[#2A2D30]' : 'bg-[#2A2D30]/20'
      } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-[#F1EEE6] shadow-sm transition-all duration-300 ${
          checked ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  );
}
