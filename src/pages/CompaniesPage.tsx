import React, { useState, useMemo, useEffect } from 'react';
import { CATERING_COMPANIES } from '../data/caterers';
import { DishList, PriceTag } from '../components/VendorDetails';
import { Search, MapPin, ExternalLink } from 'lucide-react';
import { SEO } from '../routes';

interface CompaniesPageProps {
  onNavigate: (view: string) => void;
  activeFilter?: string;
  searchQuery?: string;
  locationQuery?: string;
}

const SITE_URL = 'https://losangelescateringexperts.com/companies';

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const CATEGORY_LABELS: Record<string, string> = {
  weddings: 'Wedding Catering',
  corporate: 'Corporate Events',
  breakfast: 'Breakfast & Brunch',
  tacos: 'Taco Catering',
  vegan: 'Vegan Catering',
  film: 'Film & TV Sets',
};

const setOrCreateMetaByName = (name: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setOrCreateMetaByProperty = (property: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setOrCreateCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

export const CompaniesPage: React.FC<CompaniesPageProps> = ({
  onNavigate,
  activeFilter = 'all',
  searchQuery = '',
  locationQuery = '',
}) => {
  const [filter, setFilter] = useState<string>(activeFilter);
  const [search, setSearch] = useState<string>(searchQuery);
  const [location, setLocation] = useState<string>(locationQuery);

  useEffect(() => {
    setFilter(activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    setLocation(locationQuery);
  }, [locationQuery]);

  useEffect(() => {
    const activeLabel = CATEGORY_LABELS[filter] || 'Catering Companies';
    const nextTitle =
      filter === 'all'
        ? 'Los Angeles Catering Companies Directory | Weddings, Corporate & Events'
        : `${activeLabel} in Los Angeles | Verified LA Caterers Directory`;
    const nextDescription =
      'Browse independent Los Angeles catering companies for weddings, corporate events, taco bars, and film production sets across Downtown LA, Beverly Hills, West Hollywood, Culver City, Santa Monica, Burbank, Glendale, Pasadena, Inglewood, Long Beach, East Los Angeles, Silver Lake, and the South Bay.';

    document.title = nextTitle;
    setOrCreateMetaByName('description', nextDescription);
    setOrCreateMetaByProperty('og:title', nextTitle);
    setOrCreateMetaByProperty('og:description', nextDescription);
    setOrCreateMetaByProperty('og:url', SITE_URL);
    setOrCreateCanonical(SITE_URL);
  }, [filter]);

  const filterTabs = [
    { id: 'all', label: 'All Caterers' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'breakfast', label: 'Breakfast & Brunch' },
    { id: 'tacos', label: 'Tacos' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'film', label: 'Film & TV Sets' },
  ];

  const filteredCompanies = useMemo(() => {
    const q = search.trim().toLowerCase();
    const loc = location.trim().toLowerCase();

    return CATERING_COMPANIES.filter((company) => {
      const matchesCategory =
        filter === 'all' ||
        company.categories.includes(filter) ||
        company.tags.some((t) => t.toLowerCase().includes(filter.toLowerCase()));

      if (!matchesCategory) return false;

      if (loc && !company.area.toLowerCase().includes(loc)) {
        return false;
      }
 if (!q) return true;
  const haystack = [
        company.name,
        company.area,
        company.description || '',
        ...company.tags,
        ...company.categories,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [filter, search, location]);

  const resetAllFilters = () => {
    setSearch('');
    setLocation('');
    setFilter('all');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
          Los Angeles Catering Companies Directory
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed mb-6">
          Compare independent caterers for weddings, corporate events, live taco bars, and film production crews across Downtown LA, Beverly Hills, West Hollywood, Culver City, Santa Monica, Burbank, Glendale, Pasadena, Inglewood, Long Beach, East Los Angeles, Silver Lake, and the South Bay.
        </p>

        {/* Filter buttons */}
        <div
          role="group"
          aria-label="Filter catering companies by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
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
          Listings are independently compiled and not ranked by paid placement. Contact providers directly to confirm availability, menus, and permits.
        </p>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800">
          Showing {filteredCompanies.length} Catering Compan{filteredCompanies.length === 1 ? 'y' : 'ies'}
        </h2>
        {(search || location || filter !== 'all') && (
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
          {filteredCompanies.map((company) => {
            const primaryCategory =
              CATEGORY_LABELS[company.categories[0]] || 'Event Catering';
            const verifiedDishes = Array.isArray(
              (company as { signatureDishes?: string[] }).signatureDishes
            )
              ? (company as { signatureDishes?: string[] }).signatureDishes!.filter(Boolean)
              : [];

            return (
              <article
                key={company.id}
                id={company.id}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200">
                      {primaryCategory}
                    </span>
                    {company.priceLevel && (
                      <span className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-sm">
                        {company.priceLevel}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-1">
                    {company.url ? (
                      <a
                        href={company.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-amber-800 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{company.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-gray-500" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{company.name}</span>
                    )}
                  </h3>

                  <p className="text-xs text-gray-600 flex items-center gap-1 mb-2.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" aria-hidden="true" />
                    <span>{company.area}</span>
                  </p>

                  <PriceTag price={company.price} />

                  {company.description && (
                    <p className="text-xs text-gray-700 line-clamp-3 mb-3 leading-relaxed">
                      {company.description}
                    </p>
                  )}

                  <DishList dishes={company.dishes} />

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
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-gray-100">
                    {company.url ? (
                      <a
                        href={company.url}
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
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-700 text-sm mb-4">
            No caterers found matching the selected criteria.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-4 py-2 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition cursor-pointer"
          >
            Show All Caterers
          </button>
        </div>
      )}

      {/* Local planning & navigation context */}
      <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
        <h2 className="text-base font-bold text-gray-900">
          Planning Catering Across Greater Los Angeles
        </h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Listed companies cover events across Downtown LA, Beverly Hills, West Hollywood, Culver City, Santa Monica, Burbank, Glendale, Pasadena, Inglewood, Long Beach, East Los Angeles, Silver Lake, and the South Bay, subject to each provider&apos;s service radius and date availability.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={viewPath('home')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Use the Catering Cost Calculator &rarr;
          </a>
          <a
            href={viewPath('catering-costs')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-costs');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            What catering costs in Los Angeles, by style and headcount &rarr;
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
            href={viewPath('catering-cost-los-angeles')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-cost-los-angeles');
            }}
            className="inline-block text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Catering cost in Los Angeles, by event type &rarr;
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

      {/* Claim or Add notice */}
      <div className="bg-gray-100 rounded-xl p-6 text-center text-xs text-gray-700">
        <p className="font-semibold text-gray-900 mb-1">
          Are you a licensed Los Angeles caterer or taco truck owner?
        </p>
        <p className="mb-3">
          Submit your business details to connect with event hosts, corporate coordinators, and wedding planners across LA County.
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
