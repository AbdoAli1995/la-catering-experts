import React from 'react';
import { ArrowRight, Calculator, ExternalLink, Heart, MapPin } from 'lucide-react';
import { WEDDING_CATERER_PRICES } from '../data/cateringCosts';
import { WEDDING_CATERERS, WEDDING_FAQ, WEDDING_STATS } from '../data/weddingCaterers';
import { companyPath } from '../data/companyPages';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { DishList, PriceTag } from '../components/VendorDetails';
import { photoFor } from '../data/companyPhotos';
import { companyLink } from '../lib/companyLink';
import { SEO } from '../routes';
import type { ServiceStyle } from '../types';

interface WeddingCateringPageProps {
  onNavigate: (view: string) => void;
}

const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const STYLE_LABELS: Record<ServiceStyle, string> = {
  'drop-off': 'Drop-Off',
  'full-service': 'Full Service',
  buffet: 'Buffet',
  'boxed-lunch': 'Boxed Lunch',
};

const formatCards = [
  {
    title: 'Full-service wedding catering',
    count: WEDDING_STATS.fullService,
    detail:
      'Staff stay for service and clearing. This is the format behind most plated receptions and staffed stations, and the one where staffing, rentals and service charge change the quote most.',
  },
  {
    title: 'Buffet and chef stations',
    count: WEDDING_STATS.buffet,
    detail:
      'Guests serve themselves or are served at stations. The published planning bracket for a staffed buffet is separate from a plated dinner, so compare quotes by format first.',
  },
  {
    title: 'Drop-off wedding food',
    count: WEDDING_STATS.dropOff,
    detail:
      'Food arrives ready to serve and no catering staff stay. It can suit a smaller or venue-staffed reception, but setup, holding, serving pieces and cleanup have to be assigned to someone.',
  },
  {
    title: 'Boxed lunch and packaged formats',
    count: WEDDING_STATS.boxedLunch,
    detail:
      'Packaged food is listed by a few wedding caterers here, usually for rehearsal, crew or daytime events rather than the reception itself. Confirm exactly what the package covers.',
  },
];

const areaGroups = [
  ['Pasadena and the San Gabriel Valley', 'Pasadena', '/catering/pasadena'],
  ['Culver City and the Westside', 'Culver City', '/catering/culver-city'],
  ['Santa Monica', 'Santa Monica', '/catering/santa-monica'],
  ['Downtown Los Angeles', 'Downtown', '/catering/downtown-los-angeles'],
  ['Burbank and the Valley side', 'Burbank', '/catering/burbank'],
  ['Beverly Hills', 'Beverly Hills', null],
  ['South Bay', 'South Bay', null],
  ['Long Beach', 'Long Beach', null],
].map(([label, needle, path]) => ({
  label: label as string,
  path: path as string | null,
  count: WEDDING_CATERERS.filter((company) => company.area.toLowerCase().includes((needle as string).toLowerCase())).length,
})).filter((group) => group.count > 0);

export const WeddingCateringPage: React.FC<WeddingCateringPageProps> = ({ onNavigate }) => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
        <Heart className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
        {WEDDING_STATS.caterers} wedding caterers &middot; Los Angeles County
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
        Wedding Catering in Los Angeles
      </h1>
      <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed mb-4">
        Wedding caterers in Los Angeles, listed by the part of the county each company says it covers, the service
        style it states, the dishes it publishes and the price it publishes if it publishes one. This is an
        independent directory, not a caterer: nothing here is ranked, rated or paid for, and no booking is taken on
        this site.
      </p>
      <p className="text-sm text-gray-700 max-w-3xl leading-relaxed mb-6">
        A company appears here only when weddings are in the work it advertises in its directory record. That keeps
        the count on this page, the Weddings filter and the cost pages on one definition instead of mixing structured
        categories with descriptive tags.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Wedding caterers</p>
          <p className="text-lg font-extrabold text-gray-900">{WEDDING_STATS.caterers}</p>
          <p className="text-[11px] text-gray-600">list weddings in their categories</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">State full service</p>
          <p className="text-lg font-extrabold text-gray-900">{WEDDING_STATS.fullService}</p>
          <p className="text-[11px] text-gray-600">staff stay for the event</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Publish a price</p>
          <p className="text-lg font-extrabold text-gray-900">{WEDDING_STATS.withPublishedPrice}</p>
          <p className="text-[11px] text-gray-600">none as a wedding package</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Weddings only</p>
          <p className="text-lg font-extrabold text-gray-900">{WEDDING_STATS.weddingsOnly}</p>
          <p className="text-[11px] text-gray-600">no other category listed</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href="#wedding-caterers"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition"
        >
          See the {WEDDING_STATS.caterers} wedding caterers
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href="/#estimator"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('calculator');
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Estimate a wedding food budget
        </a>
        <a
          href="/companies?category=weddings"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 text-sm font-bold transition"
        >
          Filter the full directory by Weddings
        </a>
      </div>
    </section>

    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
        Choose the format before the caterer
      </h2>
      <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
        Format decides staffing, rentals, timing and most of the price. These counts come only from service styles
        stated in each listing; {WEDDING_STATS.noStatedStyle} wedding caterers state none, so their format is a
        question for the company, not an assumption here.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formatCards.map((card) => (
          <article key={card.title} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-base font-bold text-gray-900">{card.title}</h3>
              <span className="shrink-0 rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-950">
                {card.count} listed
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{card.detail}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
        Published prices from wedding caterers here
      </h2>
      <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
        Only {WEDDING_STATS.withPublishedPrice} of the {WEDDING_STATS.caterers} publish any figure, and none publishes
        it as a wedding package price. The conditions stay attached below so a breakfast, taco-bar, package or holiday
        figure is not relabelled as a reception quote. The other {WEDDING_STATS.withoutPublishedPrice} quote per event.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th scope="col" className="py-2 pr-4 font-bold text-gray-900">Caterer</th>
              <th scope="col" className="py-2 pr-4 font-bold text-gray-900 whitespace-nowrap">Published figure</th>
              <th scope="col" className="py-2 font-bold text-gray-900">What it is published for</th>
            </tr>
          </thead>
          <tbody>
            {WEDDING_CATERER_PRICES.map((entry) => (
              <tr key={entry.vendor} className="border-b border-gray-100 align-top">
                <th scope="row" className="py-3 pr-4 font-semibold text-gray-900">{entry.vendor}</th>
                <td className="py-3 pr-4 whitespace-nowrap">
                  <span className="inline-flex rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-950">
                    {entry.published}
                  </span>
                </td>
                <td className="py-3 text-gray-700 leading-relaxed">{entry.condition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
        <a href="/catering-costs#wedding-catering-cost" className="text-xs font-bold text-amber-800 hover:underline">
          Wedding catering cost for 50, 100 and 150 guests &rarr;
        </a>
        <a
          href="/#estimator"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('calculator');
          }}
          className="text-xs font-bold text-amber-800 hover:underline"
        >
          Wedding food cost estimator &rarr;
        </a>
        <a href={viewPath('catering-cost-los-angeles')} className="text-xs font-bold text-amber-800 hover:underline">
          Catering cost in Los Angeles by event type &rarr;
        </a>
      </div>
    </section>

    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Wedding caterers by the coverage they name</h2>
      <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
        Coverage below is counted from the area line in each wedding listing, so one company can appear in more than
        one group and the groups do not add up to {WEDDING_STATS.caterers}. Use it to cut the list by venue location
        before comparing formats: a Pasadena full-service company such as{' '}
        <a href="/companies/cynthia-brooks-distinctive-catering" className="font-bold text-amber-800 hover:underline">
          Cynthia Brooks Distinctive Catering
        </a>{' '}
        is a different shortlist conversation from a taco bar such as{' '}
        <a href="/companies/adens-taco-catering" className="font-bold text-amber-800 hover:underline">
          Aden&rsquo;s Taco Catering
        </a>
        , which publishes a starting price and a guest minimum, or an event-production team such as{' '}
        <a href="/companies/carmelized-productions" className="font-bold text-amber-800 hover:underline">
          Carmelized Productions
        </a>
        .
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {areaGroups.map((group) => (
          <div key={group.label} className="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
            <p className="text-lg font-extrabold text-gray-900">{group.count}</p>
            <p className="text-xs font-bold text-gray-800 leading-relaxed">{group.label}</p>
            {group.path && (
              <a href={group.path} className="mt-2 inline-block text-xs font-bold text-amber-800 hover:underline">
                Caterers naming this area &rarr;
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
    <section id="wedding-caterers" className="space-y-5 scroll-mt-24">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          {WEDDING_STATS.caterers} wedding caterers in the Los Angeles directory
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
          Coverage is the area each company names, not a promise that your date is open. Dishes are the ones each
          company publishes; a short dish list means it publishes little, not that it cooks little.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {WEDDING_CATERERS.map((company, index) => (
          <article
            key={company.id}
            className="company-card relative isolate bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md transition flex flex-col overflow-hidden"
          >
            <CompanyPhotoFigure photo={photoFor(company.id)} companyName={company.name} eager={index < 3} />
            <div className="p-5 flex flex-1 flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                  <a
                    href={companyPath(company)}
                    className="company-card__profile-link inline-flex items-center gap-1 hover:text-amber-800 hover:underline"
                  >
                    <span>{company.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-gray-500" aria-hidden="true" />
                  </a>
                </h3>
                <p className="text-xs text-gray-600 flex items-center gap-1 mb-2.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" aria-hidden="true" />
                  <span>{company.area}</span>
                </p>
                <PriceTag price={company.price} />
                {company.serviceStyles && company.serviceStyles.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 mb-3" aria-label="Service styles">
                    {company.serviceStyles.map((style) => (
                      <span
                        key={style}
                        className="px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-emerald-50 text-emerald-950 border border-emerald-200"
                      >
                        {STYLE_LABELS[style]}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-500 mb-3">Service style not stated in listing</p>
                )}
                {company.description && (
                  <p className="text-xs text-gray-700 line-clamp-3 mb-3 leading-relaxed">{company.description}</p>
                )}
                <DishList dishes={company.dishes} preview={3} />
              </div>
              {company.url && (
                <div className="pt-3 border-t border-gray-100">
                  <a
                    href={companyLink(company.url)} data-company={company.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold transition"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Questions that make wedding quotes comparable</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        {[
          ['Venue rules', 'Is the caterer approved at the venue, and are open flame, propane, loading access and kitchen use allowed?'],
          ['Staffing window', 'How many staff are included, from setup through clearing, and what does overtime cost?'],
          ['Rentals and bar', 'Who supplies tables, linen, china, glassware and bar service, and are permits included or separate?'],
          ['Quote lines', 'Are food, staffing, service charge, gratuity, delivery, rentals and tax separate lines in writing?'],
        ].map(([title, detail]) => (
          <article key={title} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{detail}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6">
        <a href={viewPath('companies')} className="text-xs font-bold text-amber-800 hover:underline">
          All catering companies in Los Angeles &rarr;
        </a>
        <a href={viewPath('taco-catering')} className="text-xs font-bold text-amber-800 hover:underline">
          Taco catering for a wedding or reception &rarr;
        </a>
        <a href={viewPath('corporate-catering')} className="text-xs font-bold text-amber-800 hover:underline">
          Corporate catering in Los Angeles &rarr;
        </a>
      </div>
    </section>

    <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Wedding catering in Los Angeles: questions</h2>
      <div className="space-y-5">
        {WEDDING_FAQ.map((entry) => (
          <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
            <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);
