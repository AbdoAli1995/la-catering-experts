import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (view: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <button
        onClick={() => onNavigate('calculator')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>

      <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-xs space-y-6 text-sm text-gray-700 leading-relaxed">
        <header className="border-b border-gray-100 pb-6 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gray-100 text-gray-800 mb-2">
            <Shield className="w-3.5 h-3.5 text-amber-600" />
            Compliance &amp; Privacy
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-500">Effective Date: December 20, 2026</p>
        </header>

        <p>
          At <strong>Los Angeles Catering Experts</strong> (accessible from https://losangelescateringexperts.com),
          one of our main priorities is the privacy of our visitors. This Privacy Policy explains what information
          the site collects and how it is used.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          1. Information We Collect
        </h2>
        <p>
          You do not need an account to browse the site, use the catering calculator, or read the directory
          listings. Our hosting provider, Cloudflare, records a standard server log for each request: IP address,
          browser type, the page requested, the date and time, and the referring page. We also use Cloudflare Web
          Analytics, the page-view measurement Cloudflare provides as our CDN. It counts page views and page-load
          speed so we can see which pages are useful and how quickly they load. It is cookieless: it sets no
          cookies, stores nothing in your browser, and does not fingerprint visitors, so it does not build a
          cross-site profile of you. We do not run Google Analytics, and apart from Cloudflare Web Analytics we
          use no analytics service. We do not build a profile of individual visitors.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          2. Cookies and Local Storage
        </h2>
        <p>
          This site sets no analytics or advertising cookies today. The analytics described in section 1 is
          cookieless and places nothing in your browser. The site stores one item in your browser: your answer to
          the cookie banner, so that we do not ask you again. That answer is kept in your browser, not on our
          server. You can clear it at any time by clearing your browser data. If we add cookie-based analytics or
          advertising later, this section will name the provider and you will be asked again.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          3. Third-Party Advertising
        </h2>
        <p>
          We do not run third-party advertising today. If we add Google AdSense, Google and its partners will use
          cookies to serve ads based on your visits to this and other websites. You will be able to opt out of
          personalised advertising in Google&rsquo;s Ads Settings, and this section will link to it before any ads
          appear.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          4. Information You Send Us
        </h2>
        <p>
          The estimate form, the contact form, the listing request form and the privacy request form send what you
          type to Web3Forms, a form-delivery service, which emails it to{' '}
          <a href="mailto:contact@losangelescateringexperts.com" className="text-amber-700 underline font-medium">
            contact@losangelescateringexperts.com
          </a>
          . That is the only personal information this site collects: the details you choose to type. We use it to
          reply to you and to prepare the estimate you asked for. We do not sell it, we do not use it for
          advertising, and we do not add you to a mailing list. You can ask us to delete it at any time through
          the Do Not Sell or Share My Personal Information page.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          5. CCPA Privacy Rights (Do Not Sell My Personal Information)
        </h2>
        <p>
          Under the California Consumer Privacy Act, California consumers have the right to ask a business to
          disclose the categories and specific pieces of personal data it has collected, to delete it, and to stop
          selling or sharing it. We do not sell personal information. To make a request, use the{' '}
          <button
            onClick={() => onNavigate('do-not-sell')}
            className="text-amber-700 underline font-semibold"
          >
            Do Not Sell or Share My Personal Information page
          </button>
          . We respond within 45 days.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          6. GDPR Data Protection Rights
        </h2>
        <p>
          If you are in the European Economic Area or the United Kingdom, you have the right to access the
          personal data we hold about you, to have it corrected, to have it erased, to restrict how it is
          processed, to object to processing, and to receive it in a portable format. The site is aimed at people
          planning events in Los Angeles, and the only personal data it holds is what you type into a form. To
          exercise any of these rights, use the{' '}
          <button
            onClick={() => onNavigate('do-not-sell')}
            className="text-amber-700 underline font-semibold"
          >
            Do Not Sell or Share My Personal Information page
          </button>
          , or email us, and we respond within 45 days.
        </p>

        <h2 className="text-lg font-bold text-gray-900 pt-3 border-t border-gray-100">
          7. Contact Us
        </h2>
        <p>
          If you have questions about this Privacy Policy, or want to know what we hold about you, email{' '}
          <a href="mailto:contact@losangelescateringexperts.com" className="text-amber-700 underline font-medium">
            contact@losangelescateringexperts.com
          </a>
          .
        </p>
      </div>
    </div>
  );
};
