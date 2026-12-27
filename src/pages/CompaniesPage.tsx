import React, { useState, useMemo, useEffect } from 'react';
import { ALL_COMPANIES } from '../data/caterers';
import { STYLE_BANDS } from '../data/cateringCosts';
import {
  COMPANIES_FAQ,
  DIRECTORY_INTRO,
  DIRECTORY_STATS,
  READING_THE_LISTINGS, AREA_COMPARISON_ROWS, SERVICE_STYLE_COMPARISON_ROWS, COMPARISON_COST_LINKS,
} from '../data/companiesDirectory';
import { DishList, PriceTag } from '../components/VendorDetails';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { photoFor } from '../data/companyPhotos';
import { CATEGORY_LABELS, companyPath } from '../data/companyPages';
import { tagLabel } from '../data/tagLabels';
import { ArrowRight, Flame, Search, MapPin, ExternalLink, Users } from 'lucide-react';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';
import type { ServiceStyle } from '../types';

interface CompaniesPageProps {
  onNavigate: (view: string) => void;
  activeFilter?: string;
  searchQuery?: string;
  locationQuery?: string;
}

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

export const CompaniesPage: React.FC<CompaniesPageProps> = ({
  onNavigate,
  activeFilter = 'all',
  searchQuery = '',
  locationQuery = '',
}) => {
  // Title, description, canonical and robots are applied once per route by App
  // (see applyRouteSeo in src/App.tsx), which reads them from src/routes.ts.
  // This page used to rewrite them on mount with different wording, so the
  // hydrated page and the prerendered HTML disagreed. It no longer touches them.
  const [filter, setFilter] = useState<string>(activeFilter);
  const [serviceStyle, setServiceStyle] = useState<'all' | ServiceStyle>('all');
  const [search, setSearch] = useState<string>(searchQuery);
  const [location, setLocation] = useState<string>(locationQuery);

  // The homepage search bar and category chips hand their values in as props;
  // these keep the page in step when that happens without a remount.
  useEffect(() => {
    setFilter(activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    setLocation(locationQuery);
  }, [locationQuery]);

  // Deep links such as /companies?category=weddings preselect the filters
  // after hydration and survive sharing or reopening; the canonical page
  // stays /companies, so filtered states do not become duplicate pages.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const style = params.get('style');
    const category = params.get('category');
    if (style && ['drop-off', 'full-service', 'buffet', 'boxed-lunch'].includes(style)) {
      setServiceStyle(style as ServiceStyle);
    }
    if (
      category &&
      ['weddings', 'corporate', 'breakfast', 'tacos', 'vegan', 'film'].includes(category)
    ) {
      setFilter(category);
    }
  }, []);

  const syncFilterUrl = (category: string, style: 'all' | ServiceStyle) => {
    const params = new URLSearchParams(window.location.search);
    if (category === 'all') params.delete('category');
    else params.set('category', category);
    if (style === 'all') params.delete('style');
    else params.set('style', style);
    const query = params.toString();
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
    );
  };

  const chooseFilter = (category: string) => {
    setFilter(category);
    syncFilterUrl(category, serviceStyle);
  };

  const chooseServiceStyle = (style: 'all' | ServiceStyle) => {
    setServiceStyle(style);
    syncFilterUrl(filter, style);
  };

  // A category handed in from the homepage becomes a shareable deep link too.
  useEffect(() => {
    if (activeFilter !== 'all') syncFilterUrl(activeFilter, serviceStyle);
    // serviceStyle is read for the current URL only; syncing on its change is
    // handled by chooseServiceStyle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilter]);

  const filterTabs = [
    { id: 'all', label: 'All Caterers', count: DIRECTORY_STATS.companies },
    { id: 'weddings', label: 'Weddings', count: DIRECTORY_STATS.weddings },
    { id: 'corporate', label: 'Corporate', count: DIRECTORY_STATS.corporate },
    { id: 'breakfast', label: 'Breakfast & Brunch', count: DIRECTORY_STATS.breakfast },
    { id: 'tacos', label: 'Tacos', count: DIRECTORY_STATS.tacos },
    { id: 'vegan', label: 'Vegan', count: DIRECTORY_STATS.vegan },
    { id: 'film', label: 'Film & TV Sets', count: DIRECTORY_STATS.film },
  ];

  const serviceStyleTabs = (
    [
      { id: 'all', label: 'Any service style' },
      { id: 'drop-off', label: 'Drop-Off' },
      { id: 'full-service', label: 'Full Service' },
      { id: 'buffet', label: 'Buffet' },
      { id: 'boxed-lunch', label: 'Boxed Lunch' },
    ] as { id: 'all' | ServiceStyle; label: string }[]
  )
    .map((tab) => ({
      ...tab,
      count:
        tab.id === 'all'
          ? ALL_COMPANIES.length
          : ALL_COMPANIES.filter((company) =>
              company.serviceStyles?.includes(tab.id as ServiceStyle)
            ).length,
    }))
    .filter((tab) => tab.id === 'all' || tab.count > 0);

  const filteredCompanies = useMemo(() => {
    const q = search.trim().toLowerCase();
    const loc = location.trim().toLowerCase();

    return ALL_COMPANIES.filter((company) => {
      // Categories are the only classification. Tags are descriptive labels:
      // matching them here made Weddings show 30 while the button counted the
      // 28 companies whose categories list weddings, and Vegan show 8 for 1.
      const matchesCategory = filter === 'all' || company.categories.includes(filter);

      if (!matchesCategory) return false;

      if (serviceStyle !== 'all' && !company.serviceStyles?.includes(serviceStyle)) {
        return false;
      }

      if (loc && !company.area.toLowerCase().includes(loc)) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        company.name,
        company.area,
        company.description || '',
        ...company.tags,
        ...company.tags.map(tagLabel),
        ...company.categories,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [filter, serviceStyle, search, location]);

  const resetAllFilters = () => {
    setSearch('');
    setLocation('');
    setFilter('all');
    setServiceStyle('all');
    syncFilterUrl('all', 'all');
  };

  const activeTab = filterTabs.find((tab) => tab.id === filter);
  const contextHeading =
    filter === 'weddings'
      ? 'Wedding Caterers in Los Angeles'
      : filter === 'corporate'
        ? 'Corporate Catering Companies in Los Angeles'
        : filter === 'tacos'
          ? 'Taco Catering Companies in Los Angeles'
          : filter === 'film'
            ? 'Film and TV Catering Companies in Los Angeles'
            : filter === 'breakfast'
              ? 'Breakfast and Brunch Catering Companies in Los Angeles'
              : filter === 'vegan'
                ? 'Vegan Catering Companies in Los Angeles'
                : 'Catering Companies in Los Angeles';

  // Contextual title for a shared filtered link; canonical remains /companies.
  useEffect(() => {
    document.title =
      filter === 'all'
        ? SEO.companies.title
        : `${contextHeading} | Los Angeles Catering Experts`;
  }, [filter, contextHeading]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <Users className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          {DIRECTORY_STATS.companies} caterers &middot; Los Angeles County
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          {contextHeading}
        </h1>
        {filter !== 'all' && activeTab && (
          <p className="text-sm font-semibold text-amber-900 mb-3">
            Showing the {activeTab.count} companies that list {activeTab.label.toLowerCase()} in their categories.
            {filter === 'weddings' && (
              <>
                {' '}
                <a href="/wedding-catering" className="underline hover:text-amber-700">
                  Open the wedding catering guide
                </a>
                .
              </>
            )}
          </p>
        )}
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed mb-6">{DIRECTORY_INTRO}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Companies listed</p>
            <p className="text-lg font-extrabold text-gray-900">{DIRECTORY_STATS.companies}</p>
            <p className="text-[11px] text-gray-600">all with a website</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Corporate / weddings</p>
            <p className="text-lg font-extrabold text-gray-900">
              {DIRECTORY_STATS.corporate} / {DIRECTORY_STATS.weddings}
            </p>
            <p className="text-[11px] text-gray-600">companies listing each</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Publish a price</p>
            <p className="text-lg font-extrabold text-gray-900">{DIRECTORY_STATS.withPublishedPrice}</p>
            <p className="text-[11px] text-gray-600">per-person figures, from {DIRECTORY_STATS.lowestPrice !== null ? `$${DIRECTORY_STATS.lowestPrice}` : '—'}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Taco carts</p>
            <p className="text-lg font-extrabold text-gray-900">{DIRECTORY_STATS.tacoProviders}</p>
            <p className="text-[11px] text-gray-600">listed on the taco page</p>
          </div>
        </div>

        {/* Filter buttons */}
        <div
          role="group"
          aria-label="Filter catering companies by category"
          className="flex flex-wrap items-center gap-2 mb-4"
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => chooseFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {tab.label}
                {tab.count > 0 && <span className="ml-1 opacity-70">({tab.count})</span>}
              </button>
            );
          })}
        </div>

        {/* Service style filter */}
        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">Service style</p>
        <div
          role="group"
          aria-label="Filter catering companies by service style"
          className="flex flex-wrap items-center gap-2 mb-4"
        >
          {serviceStyleTabs.map((tab) => {
            const isActive = serviceStyle === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => chooseServiceStyle(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {tab.label}
                <span className="ml-1 opacity-70">({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Search controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl text-left">
          <div className="relative">
            <label htmlFor="companies-search-input" className="sr-only">
              Search by caterer name or cuisine
            </label>
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-2.5" aria-hidden="true" />
            <input
              id="companies-search-input"
              type="text"
              placeholder="Search by caterer name or cuisine..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-amber-600 focus:outline-hidden"
            />
          </div>
          <div className="relative">
            <label htmlFor="companies-location-input" className="sr-only">
              Filter by city or neighborhood in Los Angeles
            </label>
            <MapPin className="w-4 h-4 text-gray-500 absolute left-3.5 top-2.5" aria-hidden="true" />
            <input
              id="companies-location-input"
              type="text"
              placeholder="Filter by city/area (e.g. Burbank, Beverly Hills)..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-amber-600 focus:outline-hidden"
            />
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-4 italic">
          Listings are independently compiled and not ranked by paid placement. Contact providers directly to confirm
          availability, menus, and permits.
        </p>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800">
          {`Showing ${filteredCompanies.length} Catering ${filteredCompanies.length === 1 ? 'Company' : 'Companies'}`}
        </h2>
        {(search || location || filter !== 'all' || serviceStyle !== 'all') && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs text-amber-800 hover:underline font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid of Company Cards */}
      {filteredCompanies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCompanies.map((company, index) => {
            const verifiedDishes = Array.isArray(
              (company as { signatureDishes?: string[] }).signatureDishes
            )
              ? (company as { signatureDishes?: string[] }).signatureDishes!.filter(Boolean)
              : [];

            return (
              <article
                key={company.id}
                id={company.id}
                className="company-card relative isolate bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md transition flex flex-col overflow-hidden scroll-mt-24"
              >
                <CompanyPhotoFigure
                  photo={photoFor(company.id)}
                  companyName={company.name}
                  eager={index < 3}
                />
                <div className="p-5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {company.categories.map((category) => (
                        <span
                          key={category}
                          className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200"
                        >
                          {CATEGORY_LABELS[category] ?? category}
                        </span>
                      ))}
                    </div>
                    {company.priceLevel && (
                      <span className="shrink-0 text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-sm">
                        {company.priceLevel}
                      </span>
                    )}
                  </div>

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

                  {company.serviceStyles && company.serviceStyles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3" aria-label="Service styles">
                      {company.serviceStyles.map((style) => (
                        <span
                          key={style}
                          className="px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-emerald-50 text-emerald-950 border border-emerald-200"
                        >
                          {{ 'drop-off': 'Drop-Off', 'full-service': 'Full Service', buffet: 'Buffet', 'boxed-lunch': 'Boxed Lunch' }[style]}
                        </span>
                      ))}
                    </div>
                  )}

                  {company.description && (
                    <p className="text-xs text-gray-700 line-clamp-3 mb-3 leading-relaxed">
                      {company.description}
                    </p>
                  )}

                  <DishList dishes={company.dishes} preview={3} />

                  {verifiedDishes.length > 0 && (
                    <p className="text-xs text-gray-700 mb-4 leading-relaxed">
                      <span className="font-semibold text-gray-900">Featured Menu Items: </span>
                      {verifiedDishes.join(', ')}
                    </p>
                  )}
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {company.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-sm text-xs font-medium bg-amber-50 text-amber-950 border border-amber-200/80"
                      >
                        {tagLabel(tag)}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-gray-100">
                    {company.url ? (
                      <a
                        href={companyLink(company.url)} data-company={company.name}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold transition"
                      >
                        <span>Visit Official Website</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={viewPath('list-your-business')}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('list-your-business');
                        }}
                        className="block w-full py-2 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold transition cursor-pointer"
                      >
                        Claim or View Listing
                      </a>
                    )}
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-700 text-sm mb-4">No caterers found matching the selected criteria.</p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-4 py-2 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition cursor-pointer"
          >
            Show All Caterers
          </button>
        </div>
      )}

      {/* Drop-off intent, served by the filter above rather than a separate page */}
      <section id="drop-off-catering" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Drop-off catering in Los Angeles</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          Drop-off means the food is delivered in trays or boxes, set down and labeled, and no staff stay on site, which
          is why it is the usual format for office lunches. Use the Drop-Off service-style filter above to see the{' '}
          {ALL_COMPANIES.filter((c) => c.serviceStyles?.includes('drop-off')).length} companies in this directory whose
          own listing states drop-off service; a company without that label has not stated it, so it is not assumed.
        </p>
        <h3 className="text-sm font-bold text-gray-900 mb-2">Published minimums</h3>
        <ul className="space-y-2 mb-4">
          {ALL_COMPANIES.filter(
            (c) => c.serviceStyles?.includes('drop-off') && c.price?.note?.toLowerCase().includes('minimum')
          ).map((company) => (
            <li key={company.id} className="text-xs text-gray-700 leading-relaxed">
              <a href={companyPath(company)} className="font-semibold text-gray-900 hover:text-amber-800 hover:underline">
                {company.name}
              </a>
              {': '}
              {company.price?.qualifier ? `${company.price.qualifier} ` : ''}${company.price?.amount} {company.price?.unit}
              {company.price?.note ? ` (${company.price.note})` : ''}
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-700 leading-relaxed">
          Every other drop-off caterer&rsquo;s minimum varies by caterer, address and date, and is confirmed on the
          quote rather than guessed here. For office-lunch totals by headcount, see{' '}
          <a
            href="/corporate-catering#office-lunch-cost"
            className="font-bold text-amber-800 hover:underline"
          >
            office lunch catering cost in Los Angeles
          </a>
          .
        </p>
      </section>

      {/* What catering costs */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What catering costs in Los Angeles, by service style
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Most people arrive at a directory with a budget and no names. These are the planning ranges this site
          publishes, compiled from named sources on the cost pages, and the service style is what moves the number more
          than the guest count does.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th scope="col" className="py-2 pr-4 font-bold text-gray-900">
                  Service style
                </th>
                <th scope="col" className="py-2 pr-4 font-bold text-gray-900 whitespace-nowrap">
                  Per guest
                </th>
                <th scope="col" className="py-2 font-bold text-gray-900">
                  What that buys
                </th>
              </tr>
            </thead>
            <tbody>
              {STYLE_BANDS.map((entry) => (
                <tr key={entry.id} className="border-b border-gray-100 align-top">
                  <td className="py-3 pr-4 font-semibold text-gray-900">{entry.style}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs font-bold text-amber-950">
                      {`$${entry.low} to $${entry.high}${entry.openEnded ? '+' : ''}`}
                    </span>
                  </td>
                  <td className="py-3 text-gray-700 leading-relaxed">{entry.includes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Planning ranges, not quotes. They exclude tax, service charge and gratuity, and a real caterer will quote a
          different number once they know your menu, venue and date.
        </p>

        <div className="flex flex-wrap gap-4 mt-4">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Estimate a total for your guest count
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catering-costs')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Catering costs by style and headcount, with sources
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catering-cost-los-angeles')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Per-guest prices by event type
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* How to read a listing */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">How to read a listing on this page</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Four fields decide whether a listing is worth a call, and each one means less than it looks like it means.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {READING_THE_LISTINGS.map((point) => (
            <div key={point.question} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{point.question}</h3>
              <p className="text-xs text-gray-700 leading-relaxed">{point.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Taco carts */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Taco carts and food trucks are on a separate list
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          {DIRECTORY_STATS.tacoProviders} taco cart and taco truck operators are listed on the taco catering page, with
          the minimum guest count and starting price each one publishes. {DIRECTORY_STATS.tacos} of the companies above
          also list taco work, so the two lists overlap rather than compete. If your event is a backyard party or a crew
          lunch with a fixed headcount, the taco page is the shorter path.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('taco-catering')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold transition cursor-pointer"
        >
          <Flame className="w-3.5 h-3.5" aria-hidden="true" />
          Taco catering in Los Angeles: {DIRECTORY_STATS.tacoProviders} operators
        </button>
      </section>

      {/* Event-type guides: crawlable paths from the highest-impression page */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Catering companies in Los Angeles by event type
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          The directory counts a company under an event type only when that work is in its categories. Start with the
          guide for the job, then use the filters above to narrow by service style, area or cuisine.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              href: '/wedding-catering',
              title: 'Wedding catering in Los Angeles',
              detail: `${DIRECTORY_STATS.weddings} wedding caterers, stated formats and published prices with conditions.`,
            },
            {
              href: '/corporate-catering',
              title: 'Corporate catering in Los Angeles',
              detail: `${DIRECTORY_STATS.corporate} companies list corporate work, from boxed lunches to full service.`,
            },
            {
              href: '/taco-catering',
              title: 'Taco catering in Los Angeles',
              detail: `${DIRECTORY_STATS.tacoProviders} taco carts, trucks and bars with minimums and starting prices.`,
            },
            {
              href: '/film-set-catering',
              title: 'Film set catering in Los Angeles',
              detail: `${DIRECTORY_STATS.film} companies list film and TV production work.`,
            },
          ].map((guide) => (
            <a
              key={guide.href}
              href={guide.href}
              className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 hover:border-amber-300 hover:bg-amber-50/60 transition"
            >
              <span className="block text-sm font-bold text-gray-900 mb-1">{guide.title}</span>
              <span className="block text-xs text-gray-700 leading-relaxed">{guide.detail}</span>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
          Catering companies in Los Angeles: questions
        </h2>
        <div className="space-y-5">
          {COMPANIES_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Local planning & navigation context */}
      <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
        <h2 className="text-base font-bold text-gray-900">Planning Catering Across Greater Los Angeles</h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Listed companies cover events across Downtown LA, Beverly Hills, West Hollywood, Culver City, Santa Monica,
          Burbank, Glendale, Pasadena, Inglewood, Long Beach, East Los Angeles, Silver Lake, and the South Bay, subject to
          each provider&apos;s service radius and date availability.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={viewPath('calculator')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('calculator');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Use the Catering Cost Calculator &rarr;
          </a>
          <a
            href={viewPath('wedding-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('wedding-catering');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Wedding Catering in Los Angeles: {DIRECTORY_STATS.weddings} caterers &rarr;
          </a>
          <a
            href={viewPath('corporate-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('corporate-catering');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Corporate Catering in Los Angeles: costs &amp; how to choose &rarr;
          </a>
          <a
            href={viewPath('taco-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('taco-catering');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Explore Taco Catering &amp; Portion Guide &rarr;
          </a>
          <a
            href={viewPath('film-set-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('film-set-catering');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Film set &amp; production catering in Los Angeles &rarr;
          </a>
        </div>
      </section>

      <CompaniesComparisonSection /> {/* Claim or Add notice */}
      <div className="bg-gray-100 rounded-xl p-6 text-center text-xs text-gray-700">
        <p className="font-semibold text-gray-900 mb-1">
          Are you a licensed Los Angeles caterer or taco truck owner?
        </p>
        <p className="mb-3">
          Submit your business details to connect with event hosts, corporate coordinators, and wedding planners across
          LA County.
        </p>
        <a
          href={viewPath('list-your-business')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('list-your-business');
          }}
          className="inline-block px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-lg transition cursor-pointer"
        >
          Submit or Claim Your Business &rarr;
        </a>
      </div>
    </div>
  );
};


/**
 * Comparison tables for /companies. Every count comes from
 * AREA_COMPARISON_ROWS and SERVICE_STYLE_COMPARISON_ROWS, which are derived
 * at build time from the same company records listed above, so the tables
 * cannot drift from the directory they describe.
 */
const CompaniesComparisonSection: React.FC = () => (
  <section aria-labelledby="companies-comparison-heading" className="space-y-8">
    <div className="space-y-3">
      <h2
        id="companies-comparison-heading"
        className="text-xl font-bold text-gray-900"
      >
        Compare Los Angeles catering companies by area and service style
      </h2>
      <p className="text-sm leading-relaxed text-gray-700">
        Use these tables to narrow the directory before opening individual
        listings. Area rows count the companies this directory places in each
        area, and service-style rows count the companies that list each style.
        A company can cover more than one area and offer more than one style,
        so rows overlap and do not add up to the directory total.
      </p>
    </div>

    <div className="space-y-3">
      <h3 className="text-base font-bold text-gray-900">
        Catering companies by Los Angeles area
      </h3>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Area</th>
              <th scope="col" className="px-4 py-3 font-semibold">Companies</th>
              <th scope="col" className="px-4 py-3 font-semibold">Taco providers</th>
              <th scope="col" className="px-4 py-3 font-semibold">All listings</th>
              <th scope="col" className="px-4 py-3 font-semibold">
                With a published per-person price
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Largest categories listed
              </th>
            </tr>
          </thead>
          <tbody>
            {AREA_COMPARISON_ROWS.map((row) => (
              <tr key={row.path} className="border-t border-gray-100">
                <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                  <a href={row.path} className="text-amber-800 hover:underline">
                    Catering in {row.name}
                  </a>
                </th>
                <td className="px-4 py-3">{row.companyCount}</td>
                <td className="px-4 py-3">{row.tacoProviderCount}</td>
                <td className="px-4 py-3">{row.totalListings}</td>
                <td className="px-4 py-3">{row.publishedPriceCount}</td>
                <td className="px-4 py-3">
                  {row.categories
                    .slice(0, 3)
                    .map((category) => `${category.label} (${category.count})`)
                    .join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm leading-relaxed text-gray-700">
        Each area name links to that area page, where the same companies are
        listed with their categories and published prices.
      </p>
    </div>

    <div className="space-y-3">
      <h3 className="text-base font-bold text-gray-900">
        Catering companies by service style
      </h3>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Service style</th>
              <th scope="col" className="px-4 py-3 font-semibold">Companies</th>
              <th scope="col" className="px-4 py-3 font-semibold">
                With a published per-person price
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Planning range on this site
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">Price guidance</th>
            </tr>
          </thead>
          <tbody>
            {SERVICE_STYLE_COMPARISON_ROWS.map((row) => (
              <tr key={row.style} className="border-t border-gray-100">
                <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                  {row.label}
                </th>
                <td className="px-4 py-3">{row.companyCount}</td>
                <td className="px-4 py-3">{row.publishedPriceCount}</td>
                <td className="px-4 py-3">{row.planningRange}</td>
                <td className="px-4 py-3">
                  <a href={row.costPath} className="text-amber-800 hover:underline">
                    Catering costs
                  </a>{' '}
                  ·{' '}
                  <a href={row.reportPath} className="text-amber-800 hover:underline">
                    Cost report
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div className="space-y-3">
      <h3 className="text-base font-bold text-gray-900">
        How to choose from this directory
      </h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Start with the area and service style your event needs, then compare
        the shortlisted companies on the details their listings actually
        publish: cuisine and category, service area, guest minimums where
        stated, and whether a per-person price is published at all. A listing
        without a published price is not necessarily more expensive; it means
        the price has to come from a quote for your date, guest count and
        menu, so ask those companies for the same brief you give the rest.
      </p>
      <h3 className="text-base font-bold text-gray-900">
        How to check a catering price before you book
      </h3>
      <p className="text-sm leading-relaxed text-gray-700">
        Compare quotes on the same basis: per-person price, what food and
        service that price includes, staffing, rentals, delivery, service
        charges and tax. Set each quote against the planning ranges in the
        table above and the fuller breakdowns in{' '}
        {COMPARISON_COST_LINKS.map((link, index) => (
          <React.Fragment key={link.path}>
            {index > 0 ? ' and ' : ''}
            <a href={link.path} className="font-semibold text-amber-800 hover:underline">
              {link.label}
            </a>
          </React.Fragment>
        ))}
        , then confirm the final figure, minimums and fees with the company
        in writing before paying a deposit.
      </p>
    </div>
  </section>
);
