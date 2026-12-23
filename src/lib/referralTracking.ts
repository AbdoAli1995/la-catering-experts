/**
 * Cookie-free referral click tracking.
 *
 * Outbound company website links already carry UTM parameters (see
 * companyLink.ts) and are tagged with data-company={name}. This listener
 * records clicks on those links, plus tel: links, without setting cookies
 * or writing to local/session storage. Events are forwarded to gtag /
 * dataLayer when an analytics tag is present, and are always dispatched as
 * a referral_click CustomEvent on window so any other collector can
 * subscribe. Exported events can be aggregated per company and month with
 * scripts/referral-report.mjs.
 */

export type ReferralClickType = 'website' | 'phone';

export interface ReferralClickDetail {
  company: string;
  click_type: ReferralClickType;
  destination: string;
  page_path: string;
  timestamp: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

let initialized = false;

function handleClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const anchor = target.closest<HTMLAnchorElement>('a[href]');
  if (!anchor) return;

  const href = anchor.getAttribute('href') ?? '';
  const isPhone = href.toLowerCase().startsWith('tel:');
  const company = anchor.dataset.company?.trim() ?? '';

  let isOutbound = false;
  if (!isPhone) {
    try {
      const url = new URL(anchor.href, window.location.href);
      isOutbound =
        (url.protocol === 'http:' || url.protocol === 'https:') &&
        url.host !== window.location.host;
    } catch {
      isOutbound = false;
    }
  }

  // Track tagged company links, any outbound website link, and phone links.
  if (!company && !isOutbound && !isPhone) return;

  const detail: ReferralClickDetail = {
    company: company || 'unknown',
    click_type: isPhone ? 'phone' : 'website',
    destination: anchor.href,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  window.dispatchEvent(new CustomEvent<ReferralClickDetail>('referral_click', { detail }));

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'referral_click', { ...detail });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'referral_click', ...detail });
  }
}

export function initReferralTracking(): void {
  if (initialized || typeof document === 'undefined') return;
  initialized = true;
  document.addEventListener('click', handleClick, { capture: true });
}
