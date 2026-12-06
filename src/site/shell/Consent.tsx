import { useEffect, useState } from 'react';
import { ConsentProvider, useConsent } from '../../components/CookieConsent';

/* Cookie consent (src/components/CookieConsent.tsx), mounted on the client only. The provider reads the stored
   choice from localStorage while it renders, so rendering it on the server would make the static HTML disagree
   with the first client render. The footer's "Cookie settings" button reaches it through a window event. */
export default function Consent() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  return (
    <ConsentProvider>
      <PreferencesBridge />
    </ConsentProvider>
  );
}

function PreferencesBridge() {
  const { openPreferences } = useConsent();
  useEffect(() => {
    window.addEventListener('gargoyle:cookieprefs', openPreferences);
    return () => window.removeEventListener('gargoyle:cookieprefs', openPreferences);
  }, [openPreferences]);
  return null;
}
