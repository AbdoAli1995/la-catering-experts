import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Check,
  DollarSign,
  ExternalLink,
  Film,
  MapPin,
  Users,
} from 'lucide-react';
import { ALL_COMPANIES } from '../data/caterers';
import { tagLabel } from '../data/tagLabels';
import { CORPORATE_CATERERS } from '../data/corporateCaterers';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';
import { companyPath } from '../data/companyPages';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { photoFor } from '../data/companyPhotos';
import type { CateringCompany } from '../types';
import {
  CORPORATE_FAQ,
  CORPORATE_JOBS,
  COST_COMPONENTS,
  NOT_INCLUDED,
  PRICE_BANDS,
  SERVICE_AREAS,
  VENDOR_QUESTIONS,
} from '../data/corporateCatering';

interface CorporateCateringPageProps {
  onNavigate: (view: string) => void;
}

type JobGroup = 'office' | 'film' | 'fullservice';

const JOB_GROUP_LABELS: Record<JobGroup, string> = {
  office: 'Office lunches & taco bars',
  film: 'Film & production crews',
  fullservice: 'Full service & plated',
};

// Grouped from each company's own categories in src/data/caterers.ts.
const groupOf = (company: CateringCompany): JobGroup => {
  if (company.categories.includes('film')) return 'film';
  if (company.categories.includes('tacos')) return 'office';
  return 'fullservice';
};

export const CorporateCateringPage: React.FC<CorporateCateringPageProps> = ({ onNavigate }) => {
  const [jobFilter, setJobFilter] = useState<'all' | JobGroup>('all');

  const corporateCaterers = CORPORATE_CATERERS;

  const counts = useMemo(
    () => ({
      office: corporateCaterers.filter((c) => groupOf(c) === 'office').length,
      film: corporateCaterers.filter((c) => groupOf(c) === 'film').length,
      fullservice: corporateCaterers.filter((c) => groupOf(c) === 'fullservice').length,
    }),
    [corporateCaterers]
  );

  const visibleCaterers = useMemo(
    () => (jobFilter === 'all' ? corporateCaterers : corporateCaterers.filter((c) => groupOf(c) === jobFilter)),
    [corporateCaterers, jobFilter]
  );

  // Published per-person / per-box office-lunch prices from directory records.
  // Only companies that publish such a price appear; nothing is estimated.
  const officeLunchPrices = useMemo(
    () =>
      ALL_COMPANIES.filter(
        (c) =>
          c.categories.includes('corporate') &&
          c.price &&
          (c.price.unit === 'per person' || c.price.unit === 'per box') &&
          c.price.amount <= 55
      ).sort((a, b) => (a.price?.amount ?? 0) - (b.price?.amount ?? 0)),
    []
  );

  const allFilterButtons: { id: 'all' | JobGroup; label: string; count: number }[] = [
    { id: 'all', label: 'All corporate caterers', count: corporateCaterers.length },
    { id: 'fullservice', label: JOB_GROUP_LABELS.fullservice, count: counts.fullservice },
    { id: 'office', label: JOB_GROUP_LABELS.office, count: counts.office },
    { id: 'film', label: JOB_GROUP_LABELS.film, count: counts.film },
  ];

  // A filter with no caterers behind it would be a dead end on the page.
  const filterButtons = allFilterButtons.filter((tab) => tab.id === 'all' || tab.count > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <Briefcase className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Corporate Catering &middot; Los Angeles County
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Corporate Catering in Los Angeles
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed">
          Office lunches, client dinners, all-hands, offsites, launches, holiday parties and crew meals do not run on the
          same budget or the same caterer. This page sets out what each of those jobs actually needs, what corporate
          catering costs in Los Angeles and why, and how to tell one caterer from another before you sign anything.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Drop-off</p>
            <p className="text-lg font-extrabold text-gray-900">$18 to $35</p>
            <p className="text-[11px] text-gray-600">per person, food and delivery</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Full service</p>
            <p className="text-lg font-extrabold text-gray-900">$55 to $110</p>
            <p className="text-[11px] text-gray-600">per person, staff included</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Lead time</p>
            <p className="text-lg font-extrabold text-gray-900">2 to 4 weeks</p>
            <p className="text-[11px] text-gray-600">for a staffed event</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-400" aria-hidden="true" />
            Estimate your budget
          </button>
          <a
            href="#corporate-caterers"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition"
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            Browse {corporateCaterers.length} LA corporate caterers
          </a>
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          The dollar figures on this page are planning ranges, not quotes from any caterer. No caterer paid to be listed,
          and none of them supplied these numbers.
        </p>
      </div>

      {/* What the jobs actually are */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What corporate catering in LA actually covers
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          &ldquo;Corporate catering&rdquo; is eight different jobs. What separates them is not the menu. It is how many
          people are eating at once, how long the food has to hold, and whether someone has to be there to serve it.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORPORATE_JOBS.map((job) => (
            <article key={job.id} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
              <h3 className="text-base font-bold text-gray-900 mb-3">{job.name}</h3>
              <dl className="space-y-2 text-xs text-gray-700 mb-3">
                <div className="flex gap-2">
                  <dt className="shrink-0 w-24 font-semibold text-gray-900">Headcount</dt>
                  <dd>{job.headcount}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 w-24 font-semibold text-gray-900">Timing</dt>
                  <dd>{job.timing}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 w-24 font-semibold text-gray-900">Service</dt>
                  <dd>{job.serviceModel}</dd>
                </div>
              </dl>
              <p className="text-xs text-gray-700 leading-relaxed border-t border-gray-200 pt-3">
                <span className="font-semibold text-gray-900">What changes: </span>
                {job.whatChanges}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Money */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">How the money works</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          A corporate quote is a per-person food number plus a set of charges that are not per person at all. Two quotes
          that look $30 apart per head are often the same price once staff, service charge and gratuity are counted on one
          side and not the other.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {PRICE_BANDS.map((band) => (
            <article key={band.service} className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-sm font-bold text-gray-900 leading-snug">{band.service}</h3>
                <span className="shrink-0 text-sm font-extrabold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                  {band.perPerson}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed mb-2">
                <span className="font-semibold text-gray-900">Usually included: </span>
                {band.includes}
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-900">Usually not: </span>
                {band.excludes}
              </p>
            </article>
          ))}
        </div>
        <p className="text-[11px] text-gray-500 italic mb-8">
          Ranges are for planning only and are not tax-inclusive. The midpoints match the rates used by the estimator on
          this site. A real caterer will quote a different number once they know your menu, venue and date.
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">The lines inside a quote</h3>
        <ul className="space-y-3 mb-8">
          {COST_COMPONENTS.map((item) => (
            <li key={item.label} className="flex gap-2.5 text-xs text-gray-700 leading-relaxed">
              <DollarSign className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <span className="font-semibold text-gray-900">{item.label}. </span>
                {item.detail}
              </span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Usually not in the per-person price</h3>
            <ul className="space-y-2">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex gap-2 text-xs text-gray-700 leading-relaxed">
                  <AlertCircle className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Use the estimator first, then get quotes</h3>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              The calculator on this site multiplies a per-guest rate by your headcount and adds what you switch on:
              staffing at about $250 per server with one server per 35 guests, bar service at about $12 per guest, and
              rentals at about $8 per guest. Corporate events start at $35 per guest. It gives you a planning total in
              seconds so you can tell whether a quote is in the right range before you spend a week on it.
            </p>
            <p className="text-xs text-gray-700 leading-relaxed mb-4">
              It is not a quote. It shows a low to high planning range, and tax, service charge and gratuity are optional checkboxes you switch on only if your quote carries them.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
            >
              Open the LA catering cost estimator
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catering-costs')}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
            >
              See what corporate catering costs by headcount
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Office lunch cost */}
      <section id="office-lunch-cost" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Office lunch catering cost in Los Angeles
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          For a recurring office lunch, the honest starting point is what listed caterers publish themselves. The table
          below is every corporate caterer in this directory that publishes a per-person or per-box price at office-lunch
          level, with the same price worked out for 10, 25 and 50 employees. Where a caterer publishes a minimum, it is
          shown; where it does not, the minimum varies by caterer and is confirmed on the quote. Totals are the published
          price multiplied by headcount and exclude sales tax, delivery and any service charge or gratuity unless the
          caterer&rsquo;s own note says otherwise.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Caterer</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Published price</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">10 staff</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">25 staff</th>
                <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">50 staff</th>
              </tr>
            </thead>
            <tbody>
              {officeLunchPrices.map((company) => (
                <tr key={company.id} className="border-b border-gray-100 align-top">
                  <th scope="row" className="py-3 pr-3 text-left font-normal">
                    <a href={companyPath(company)} className="text-sm font-bold text-gray-900 hover:text-amber-800 hover:underline">
                      {company.name}
                    </a>
                    <span className="mt-0.5 block text-[11px] text-gray-600">{company.area}</span>
                    {company.price?.note && (
                      <span className="mt-0.5 block text-[11px] text-gray-500">{company.price.note}</span>
                    )}
                  </th>
                  <td className="py-3 pr-3 text-xs font-semibold text-amber-900">
                    {company.price?.qualifier ? `${company.price.qualifier} ` : ''}${company.price?.amount} {company.price?.unit}
                  </td>
                  {[10, 25, 50].map((count) => (
                    <td key={count} className="py-3 pr-3 text-xs font-semibold text-gray-800 whitespace-nowrap">
                      ${Math.round((company.price?.amount ?? 0) * count).toLocaleString('en-US')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Boxed lunches usually sit at the bottom of this table and delivered packages with setup at the top. A caterer
          that publishes no price is not necessarily more expensive; it means the number depends on the menu and date.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Estimate an office lunch total
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <a
            href="/companies?style=drop-off&category=corporate"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
          >
            Corporate caterers with drop-off service
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="/companies?style=boxed-lunch&category=corporate"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
          >
            Boxed lunch caterers for offices
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Choosing a vendor */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">How to choose a corporate caterer</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Almost every caterer in Los Angeles can put a good tray of food on a table. What separates them is what happens
          at the loading dock, at the guest-count deadline, and when a guest with a shellfish allergy walks up to the
          buffet. Take these questions into the first call.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VENDOR_QUESTIONS.map((group) => (
            <div key={group.title} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-3">{group.title}</h3>
              <ul className="space-y-2">
                {group.questions.map((question) => (
                  <li key={question} className="flex gap-2 text-xs text-gray-700 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-700 leading-relaxed mt-5 border-t border-gray-100 pt-5">
          One more test that costs nothing: ask what the caterer would drop from the menu for a 45-minute delivery window
          in August. A caterer who answers specifically has done it before.
        </p>
      </section>

      {/* Directory */}
      <section id="corporate-caterers" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Corporate caterers in the Los Angeles directory
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Every company below is listed in this site&rsquo;s directory with corporate in its categories. Listings are
          compiled from public information and are not ranked, rated or paid for. Contact each caterer directly for menus,
          availability and a quote.
        </p>

        <div
          role="group"
          aria-label="Filter corporate caterers by type of job"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {filterButtons.map((tab) => {
            const isActive = jobFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setJobFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive ? 'bg-amber-700 text-white shadow-xs' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCaterers.map((company) => (
            <article
              key={company.id}
              className="rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
            >
              <CompanyPhotoFigure photo={photoFor(company.id)} companyName={company.name} />
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200">
                    {JOB_GROUP_LABELS[groupOf(company)]}
                  </span>
                  {company.priceLevel && (
                    <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded-sm">
                      {company.priceLevel}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug">
                  {company.url ? (
                    <a
                      href={companyLink(company.url)} data-company={company.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-800 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{company.name}</span>
                      <ExternalLink className="w-3 h-3 text-gray-500" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>{company.name}</span>
                  )}
                </h3>

                <p className="text-[11px] text-gray-600 flex items-start gap-1 mb-2">
                  <MapPin className="w-3 h-3 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{company.area}</span>
                </p>

                {company.description && (
                  <p className="text-xs text-gray-700 leading-relaxed mb-3">{company.description}</p>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {company.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 rounded-sm text-[10px] font-medium bg-amber-50 text-amber-950 border border-amber-200/80"
                    >
                      {tagLabel(tag)}
                    </span>
                  ))}
                </div>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                  <a
                    href={companyPath(company)}
                    className="text-[11px] font-bold text-amber-800 hover:underline"
                  >
                    Listing in the directory
                  </a>
                  {!company.url && (
                    <button
                      type="button"
                      onClick={() => onNavigate('list-your-business')}
                      className="text-[11px] font-semibold text-gray-600 hover:underline cursor-pointer"
                    >
                      Claim it
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Search all {ALL_COMPANIES.length} caterers by cuisine and area
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('taco-catering')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Taco carts and taco bars for team events
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Where corporate catering gets delivered</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          Corporate events in this directory are served across Los Angeles County. Coverage is per caterer and per date,
          and the address matters more than the city: a tower in Century City and a studio in Burbank are different jobs
          for the same truck.
        </p>
        <div className="flex flex-wrap gap-2">
          {SERVICE_AREAS.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 text-gray-800 border border-gray-200"
            >
              {area}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Corporate catering questions</h2>
        <div className="space-y-5">
          {CORPORATE_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next steps */}
      <section className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Next step</h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 max-w-2xl">
          Put your headcount into the estimator to get a planning total, then use the directory to shortlist three
          caterers and ask each of them the same questions from the checklist above.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Estimate your budget
          </button>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            Open the catering directory
          </button>
          <a
            href={SEO['film-set-catering'].path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('film-set-catering');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <Film className="w-4 h-4" aria-hidden="true" />
            Film set &amp; production catering in Los Angeles
          </a>
          <a
            href={SEO['taco-catering'].path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('taco-catering');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            Taco catering for conventions &amp; conferences
          </a>
        </div>
      </section>
    </div>
  );
};
