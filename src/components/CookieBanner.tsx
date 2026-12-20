import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

interface CookieBannerProps {
  onViewPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onViewPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      // Older visitors only have the accept flag, so either one counts as answered.
      const answered = localStorage.getItem('cookiesConsent') || localStorage.getItem('cookiesAccepted');
      if (!answered) {
        setVisible(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // The banner is fixed to the bottom of the window, so while it is up it would sit
  // on top of whatever the page ends with - on a phone that is the calculator total.
  // Reserve the space instead of covering it.
  useEffect(() => {
    if (!visible) return undefined;
    const previous = document.body.style.paddingBottom;
    document.body.style.paddingBottom = '9.5rem';
    return () => {
      document.body.style.paddingBottom = previous;
    };
  }, [visible]);

  const record = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem('cookiesConsent', choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent banner"
      className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50 shadow-2xl border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <Cookie className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="text-gray-200">
            We do not set analytics or advertising cookies. The only thing this site stores in your browser is
            your answer to this banner, so that we do not ask you again. Either choice works the same way. Read
            our{' '}
            <button
              onClick={onViewPrivacy}
              className="text-amber-400 underline hover:text-amber-300 font-medium"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => record('accepted')}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-md shadow-xs text-xs sm:text-sm transition cursor-pointer"
          >
            Accept Cookies
          </button>
          <button
            onClick={() => record('declined')}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-medium rounded-md border border-gray-600 text-xs sm:text-sm transition cursor-pointer"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};
