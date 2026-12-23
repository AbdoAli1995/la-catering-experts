import React, { useState, useMemo } from 'react';
import { TACO_PROVIDERS } from '../data/caterers';
import { tagLabel } from '../data/tagLabels';
import { DishList, PriceTag } from '../components/VendorDetails';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { photoFor } from '../data/companyPhotos';
import { COMPANY_PAGES } from '../data/companyPages';
import { TACO_PAGE_FAQ } from '../data/tacoPageFaq';
import { WEDDING_STATS } from '../data/weddingCaterers';
import type { TacoProvider } from '../types';
import { Search, Flame, Truck, Utensils, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';

interface TacoCateringPageProps {
  onNavigate: (view: string) => void;
}

// طريقة الخدمة: كيف يصل الأكل للحدث
const SERVICE_TYPES = [
  { id: 'mobile', label: 'Taco Carts (Live On-Site)' },
  { id: 'truck', label: 'Taco Trucks' },
  { id: 'event', label: 'Taco Bars & Buffets' },
  { id: 'dropoff', label: 'Drop-Off Taco Trays' },
] as const;

type ServiceId = (typeof SERVICE_TYPES)[number]['id'];

// التخصص: ماذا يقدّم المزود
// التسميات تأتي من مصدر واحد مشترك مع بقية الصفحات، حتى لا يظهر الوسم
// بصيغتين مختلفتين في مكانين
const SPECIALTIES = [
  'birria',
  'al-pastor',
  'carne-asada-carnitas',
  'seafood-baja',
  'vegan',
  'breakfast',
  'gourmet-fusion',
].map((id) => ({ id, label: tagLabel(id) }));

// لا يظهر زر تخصص إلا إذا ضم هذا العدد من المزودين على الأقل
const MIN_PROVIDERS_FOR_CHIP = 3;

// تخصصات المزودين الحاليين، محددة صراحةً من نص كل مزود في caterers.ts
// المزودون الجدد يحملون tags داخل بياناتهم مباشرة
const SPECIALTY_BY_ID: Record<string, string[]> = {
  'fuego-tacos-catering': ['carne-asada-carnitas', 'vegan'],
  'leos-tacos-truck': ['al-pastor'],
  'tacos-mexla': ['birria'],
  'tacos-tamix': ['al-pastor'],
  'soho-taco': ['gourmet-fusion'],
};

/**
 * The directory profile of each taco provider, keyed by the same id.
 *
 * The profile path comes from the company pages rather than being rebuilt from
 * the id, so a card can never point at a slug that does not exist.
 */
const PROFILE_PATH_BY_ID = new Map(COMPANY_PAGES.map((page) => [page.company.id, page.path]));

const getSpecialties = (provider: TacoProvider): string[] =>
  provider.tags ?? SPECIALTY_BY_ID[provider.id] ?? [];

const specialtyLabel = (id: string) => SPECIALTIES.find((s) => s.id === id)?.label ?? id;

export const TacoCateringPage: React.FC<TacoCateringPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceId>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');

  const providers = useMemo(
    () => TACO_PROVIDERS.map((provider) => ({ provider, specialties: getSpecialties(provider) })),
    []
  );

  // لا يظهر خيار يطابق كل المزودين (لأنه لا يفرّق بين أحد) ولا خيار بلا مزودين
  const serviceOptions = useMemo(
    () =>
      SERVICE_TYPES.map((s) => ({
        ...s,
        count: TACO_PROVIDERS.filter((p) => p.category.includes(s.id)).length,
      })).filter((s) => s.count > 0 && s.count < TACO_PROVIDERS.length),
    []
  );

  const specialtyOptions = useMemo(
    () =>
      SPECIALTIES.map((s) => ({
        ...s,
        count: providers.filter((x) => x.specialties.includes(s.id)).length,
      })).filter((s) => s.count >= MIN_PROVIDERS_FOR_CHIP),
    [providers]
  );

  const filteredProviders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return providers.filter(({ provider, specialties }) => {
      if (serviceFilter !== 'all' && !provider.category.includes(serviceFilter)) return false;
      if (specialtyFilter !== 'all' && !specialties.includes(specialtyFilter)) return false;
      if (!q) return true;
      const haystack = [
        provider.name,
        provider.area,
        provider.description,
        provider.specialty || '',
        ...provider.category,
        ...specialties.map(specialtyLabel),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [providers, searchTerm, serviceFilter, specialtyFilter]);

  const hasFilters = searchTerm !== '' || serviceFilter !== 'all' || specialtyFilter !== 'all';

  const resetFilters = () => {
    setSearchTerm('');
    setServiceFilter('all');
    setSpecialtyFilter('all');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero header */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-900 mb-3">
          <Flame className="w-3.5 h-3.5 text-orange-600" />
          Los Angeles Catering Directory
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Find Taco Catering in Los Angeles
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-3xl leading-relaxed mb-6">
          Compare mobile taco cart catering, taco trucks, on-site taco bars and authentic Mexican event catering services across Southern California
          for corporate events, large-scale company parties, weddings and private celebrations.
          Explore verified providers and contact them directly for custom menus, availability, and quotes.
        </p>
        <p className="text-sm text-gray-700 max-w-3xl leading-relaxed mb-6">
          {TACO_PROVIDERS.length} taco catering providers are listed with the area each one names, its published guest
          minimum and starting price where it publishes them. The list is not ranked or paid for; compare format,
          minimum, service window and venue rules before comparing the per-person figure.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">
          <a href="/guides/how-many-tacos-per-person" className="text-xs font-bold text-amber-800 hover:underline">
            How many tacos per person &rarr;
          </a>
          <a href="/catering-costs" className="text-xs font-bold text-amber-800 hover:underline">
            Taco catering cost per guest &rarr;
          </a>
          <a href="/wedding-catering" className="text-xs font-bold text-amber-800 hover:underline">
            Wedding catering in Los Angeles &rarr;
          </a>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="search"
              aria-label="Search taco providers by name, service, meat or neighborhood"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by provider, service, meat or neighborhood (e.g. Hollywood, truck, pastor)..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
            />
          </div>

          <div>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value as 'all' | ServiceId)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-900 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
            >
              <option value="all">All Service Types</option>
              {serviceOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.count})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Specialty chips */}
        {specialtyOptions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">Specialty:</span>
            <button
              type="button"
              onClick={() => setSpecialtyFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                specialtyFilter === 'all'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              All
            </button>
            {specialtyOptions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpecialtyFilter(s.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  specialtyFilter === s.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {s.label} ({s.count})
              </button>
            ))}
          </div>
        )}

        <p className="text-[11px] text-gray-400 mt-3 italic">
          Providers are independently listed, not ranked or endorsed. Always confirm service travel radius and food handler permits directly.
        </p>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-800">
          {filteredProviders.length} Taco Catering Provider{filteredProviders.length === 1 ? '' : 's'} Found
        </h2>
        {hasFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-amber-700 hover:underline font-semibold"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid of Providers */}
      {filteredProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProviders.map(({ provider, specialties }, index) => {
            const profilePath = PROFILE_PATH_BY_ID.get(provider.id);
            const { label, Icon } = provider.category.includes('truck')
              ? { label: 'Taco Truck', Icon: Truck }
              : provider.category.includes('mobile')
              ? { label: 'Mobile Taco Cart', Icon: Flame }
              : provider.category.includes('dropoff')
              ? { label: 'Drop-Off Trays', Icon: Utensils }
              : { label: 'Taco Bar & Buffet', Icon: Utensils };

            return (
              <article
                key={provider.id}
                className="company-card relative isolate bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md transition flex flex-col overflow-hidden"
              >
                <CompanyPhotoFigure
                  photo={photoFor(provider.id)}
                  companyName={provider.name}
                  eager={index < 3}
                />
                <div className="p-6 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200">
                      <Icon className="w-3 h-3" />
                      {label}
                    </span>
                    {provider.startingPrice && (
                      <span className="text-xs font-semibold text-gray-500">
                        From {provider.startingPrice}
                      </span>
                    )}
                  </div>

                  {/* The card opens this provider's page on this site, the same way
                      every card on /companies does: the whole card is the link, and
                      the provider's own website is the second stop. */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                    {profilePath ? (
                      <a
                        href={profilePath}
                        className="company-card__profile-link inline-flex items-start gap-1 hover:text-amber-800 hover:underline"
                      >
                        <span>{provider.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-gray-500 mt-1" aria-hidden="true" />
                      </a>
                    ) : (
                      provider.name
                    )}
                  </h3>

                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                    {provider.description}
                  </p>

                  {/*
                    A directory per-person figure wins when both exist: a per-taco
                    or per-item price next to it reads as two competing quotes.
                    The vendor-published figure stays in the data either way.
                  */}
                  <PriceTag price={provider.startingPrice ? undefined : provider.price} />

                  {provider.specialty && (
                    <div className="text-[11px] bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-gray-700 mb-3">
                      <span className="font-semibold text-gray-900">Signature:</span> {provider.specialty}
                    </div>
                  )}

                  <DishList dishes={provider.dishes} label="Dishes on their menu" />

                  {specialties.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {specialties.map((id) => (
                        <span
                          key={id}
                          className="px-2 py-0.5 rounded-sm text-[10px] font-medium bg-amber-50 text-amber-900 border border-amber-200/60"
                        >
                          {specialtyLabel(id)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-start gap-1 text-xs text-gray-500 mb-3 pt-2 border-t border-gray-100">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                    <span className="text-[11px]">{provider.area}</span>
                  </div>

                  <a
                    href={companyLink(provider.url)} data-company={provider.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 hover:text-amber-800 hover:underline"
                  >
                    <span>Visit their official website</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          <p className="text-gray-500 text-sm mb-3">
            No taco providers match your filters{searchTerm ? ` for "${searchTerm}"` : ''}.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-lg hover:bg-amber-700 transition"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Guide & Advice Section */}
      <section className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            How to Choose a Taco Caterer in Los Angeles
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Ask whether your quote includes on-site taqueros, grilling setup, service window duration (typically 2–3 hours),
            travel fees, cleanup, taxes, and gratuity. For taco trucks, verify parking footprint clearance and venue street permits.
            Ensure options for vegetarians (grilled nopales, rajas con crema, mushrooms) and confirm minimum guest guarantees.
            For a corporate event, ask whether the cart can be custom-branded with your logo, and whether printing on the cart,
            signage or napkins is included or billed as an extra.
          </p>
        </div>

        <div id="conventions" className="pt-4 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Taco Catering for Conventions and Conferences in Los Angeles
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Convention and conference catering is a throughput problem before it is a menu problem. A plated lunch for 400
            delegates needs 60 to 90 minutes and a room nobody is using in between. A taco cart can serve the same 400 inside
            a 45-minute break, in the hallway outside the session room, if the setup is right. Three things decide whether it
            works in an LA venue.
          </p>
          <ul className="space-y-2.5 text-sm text-gray-700 mb-3">
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 shrink-0">&bull; Open flame and propane:</span>
              <span>
                Many Los Angeles convention centers and hotel ballrooms forbid open flame and propane indoors. Ask the venue
                for its cooking rules before you pick a cart. Propaneless and self-contained carts exist for exactly this, and
                a caterer who cannot work without a flame needs an outdoor dock or a different format.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 shrink-0">&bull; Service flow:</span>
              <span>
                One line serves roughly 300 guests an hour. For a delegate lunch over 500, ask for two or three stations, or
                tableside service that brings the food to the table so nobody queues between sessions.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-gray-900 shrink-0">&bull; Loading and access:</span>
              <span>
                Convention venues schedule the freight dock and the service elevator, and they charge for the window whether
                you use it or not. Confirm the load-in time, how long hot food can hold, and where the cart is allowed to park.
              </span>
            </li>
          </ul>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            What it costs: average taco catering prices in Los Angeles run $11 to $25 per person on the published brackets behind this guide,
            before tax, service charge and gratuity. A 500-delegate lunch works out to $5,500 to $12,500 of food, plus staffing
            and the venue&rsquo;s service charge. The full breakdown is on the catering costs page.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            What to send a convention caterer: the date and session times, the delegate count with the guarantee deadline, the
            venue name and dock access, whether the venue requires a certificate of insurance, and dietary counts. Most staffed
            events need two to four weeks&rsquo; notice, and a multi-day conference needs more.
          </p>
          <h3 className="text-base font-bold text-gray-900 mt-5 mb-2">
            Convention and conference taco catering questions
          </h3>
          <div className="space-y-3">
            {TACO_PAGE_FAQ.map((entry) => (
              <div key={entry.question} className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{entry.question}</h4>
                <p className="text-xs text-gray-700 leading-relaxed">{entry.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Taco catering for weddings in Los Angeles</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            A taco cart can work as a reception format when the venue allows the setup and the service window fits the
            timeline. Among the providers above, Acasa Food Truck lists weddings across the San Fernando Valley and
            Pink Taquiza lists weddings and bridal showers around West Hollywood, Beverly Hills and Central LA; every
            other provider still has to confirm your venue, date, minimum and cleanup terms directly.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            For a seated or staffed reception instead of a cart, compare the{' '}
            <a href="/wedding-catering" className="font-bold text-amber-800 hover:underline">
              {WEDDING_STATS.caterers} wedding caterers in Los Angeles
            </a>{' '}
            by stated service style and published price.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Areas Served Across LA County</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            These independent providers advertise service across Greater Los Angeles. Coverage in Hollywood, Downtown LA (DTLA),
            the San Fernando Valley, Pasadena, Santa Monica, Beverly Hills, South Bay, Long Beach, and Glendale varies by company and event date.
          </p>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Feeding an office or a production crew?</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            A taco cart works for a team lunch and for a crew meal, but the budget, the timing and the staffing are
            different from a party. The corporate catering guide covers drop-off versus full service, what the extra
            charges are, and the questions to ask before booking.
          </p>
          {/* Real links, and spaced: these four used to run together on one line. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={(SEO['catering-costs'] ?? SEO.calculator).path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catering-costs');
              }}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              What taco catering costs per guest &rarr;
            </a>
            <a
              href={(SEO['corporate-catering'] ?? SEO.calculator).path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('corporate-catering');
              }}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              Corporate catering in Los Angeles &rarr;
            </a>
            <a
              href={(SEO['catering-cost-los-angeles'] ?? SEO.calculator).path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catering-cost-los-angeles');
              }}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              Catering cost in Los Angeles, by event type &rarr;
            </a>
            <a
              href={(SEO['guide-tacos-per-person'] ?? SEO.calculator).path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('guide-tacos-per-person');
              }}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              How many tacos per person &rarr;
            </a>
            <a
              href={(SEO['film-set-catering'] ?? SEO.calculator).path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('film-set-catering');
              }}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              Film set and production catering in Los Angeles &rarr;
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Operate an LA taco catering business?</h4>
            <p className="text-xs text-gray-500">
              Submit your company for listing consideration or claim your listing.
            </p>
          </div>
          <button
            onClick={() => onNavigate('list-your-business')}
            className="shrink-0 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-lg transition"
          >
            Submit Your Business &rarr;
          </button>
        </div>
      </section>
    </div>
  );
};
