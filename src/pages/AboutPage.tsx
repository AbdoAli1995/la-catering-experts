import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (view: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button
        onClick={() => onNavigate('calculator')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Calculator & Directory
      </button>

      {/* Main card */}
      <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-xs space-y-8">
        <header className="border-b border-gray-100 pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            About Los Angeles Catering Experts
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            An independent directory and cost estimator for catering in Los Angeles, built because finding out what
            catering actually costs is unnecessarily hard.
          </p>
        </header>

        {/* Why this site exists */}
        <section className="bg-amber-50/60 border-l-4 border-amber-600 p-6 rounded-r-xl space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Why this site exists</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            I built this because of a question I kept failing to answer: what does catering actually cost?
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Every caterer's site wanted a form and a callback before it would tell me anything. The menus listed
            everything except a price. And when a number finally arrived, it rarely said whether tax was in it, or
            whether the people serving were included.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            So I built the thing I wanted. One place where you put in your guest count and event type, see a realistic
            range in seconds, and then look at who actually caters in Los Angeles.
          </p>
        </section>

        {/* What the estimator does */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">What the estimator does</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            It multiplies a per-guest rate by your guest count, then adds whatever you switch on.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Corporate event: $35 per guest. Wedding reception: $65 per guest. Private party: $45 per guest. Taco bar or
            casual: $25 per guest. Staffing: one server per 35 guests at $250 each. Bar service: $12 per guest. Rentals:
            $8 per guest.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            These are planning figures based on what catering in Los Angeles commonly runs. They are not quotes. They
            are not tax-inclusive, and a caterer will give you a different number once they know your menu, your venue
            and your date. The point is to get you into the right range before you start making calls, not to replace
            the call.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            The staffing line exists because of the question that started this. When a caterer quotes you a price per
            head, ask whether anyone is serving it.
          </p>
        </section>

        {/* How the directory works */}
        <section className="space-y-3 pt-4 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">How the directory works</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Listings are assembled from publicly available business information: the caterer's own website, their
            Google Business profile and their public menus.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            If you run a catering business in Los Angeles and something here is wrong, whether that is the cuisine, the
            service area, the price range or a business that has closed, tell us and we will correct it or take it
            down.
          </p>
        </section>

        {/* How listings are selected */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">How listings are selected</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              A company is listed here when it serves Los Angeles County, has a public website
              or menu, and publishes enough information for us to describe it accurately. If we
              cannot verify the basics from public sources, we leave it out.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Prices come from the companies' own pages. They are published prices, not quotes:
              your final price depends on your menu, guest count, venue and date, and only the
              caterer can quote it.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Listings are reviewed against public sources, including the caterer's own website
              and public menus. If a company or a reader sends a correction, we check it against
              those sources before we change the listing.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Nobody pays to be listed here today, and placements are not for sale. If that ever
              changes, any advertising will be clearly labeled as advertising. Links to company
              websites carry referral tags so a caterer can see that a visit came from this
              directory.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Directory and price information last reviewed: December 20, 2026.
            </p>
          </section>

          {/* What this site is not */}
        <section className="space-y-3 pt-4 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">What this site is not</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            It is not a caterer. It does not book your event or take payment for it, and you deal with the caterer
            directly. It cannot hold a date or guarantee a price.
          </p>
        </section>

        {/* Get in touch */}
        <section className="space-y-4 pt-4 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Get in touch</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Something wrong, something missing, or a listing you want changed? Use the contact page and say what you
            found. We read it.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-lg transition cursor-pointer"
            >
              Contact Us
            </button>
            <button
              onClick={() => onNavigate('list-your-business')}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition cursor-pointer"
            >
              List Your Business
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
