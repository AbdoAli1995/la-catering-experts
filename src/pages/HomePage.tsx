import React, { useEffect } from 'react';
import { DualSearchBar } from '../components/DualSearchBar';
import { CostEstimator } from '../components/CostEstimator';
import { TacoCalculator } from '../components/TacoCalculator';
import { ALL_COMPANIES } from '../data/caterers';
import { DIRECTORY_STATS } from '../data/companiesDirectory';
import { WEDDING_STATS } from '../data/weddingCaterers';
import { tagLabel } from '../data/tagLabels';
import { HelpCircle, DollarSign, ChevronRight, ShieldCheck, MapPin, ExternalLink } from 'lucide-react';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';

interface HomePageProps {
  onNavigate: (view: string) => void;
  onSearchTransfer: (query: string, location: string) => void;
  onCategoryFilterTransfer: (category: string) => void;
}

const SITE_URL = 'https://losangelescateringexperts.com/';

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const CATEGORY_LABELS: Record<string, string> = {
  weddings: 'Weddings',
  corporate: 'Corporate',
  tacos: 'Tacos',
  film: 'Film & TV',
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

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSearchTransfer,
  onCategoryFilterTransfer,
}) => {
  useEffect(() => {
    const pageTitle = 'LA Catering Cost Calculator & Directory | Los Angeles Catering Experts';
    const pageDescription =
      'Estimate per-person event catering budgets and taco portions in Los Angeles County, then compare vetted caterers for weddings, corporate events, and parties.';

    document.title = pageTitle;
    setOrCreateMetaByName('description', pageDescription);
    setOrCreateMetaByName('twitter:title', pageTitle);
    setOrCreateMetaByName('twitter:description', pageDescription);
    setOrCreateMetaByProperty('og:title', pageTitle);
    setOrCreateMetaByProperty('og:description', pageDescription);
    setOrCreateMetaByProperty('og:url', SITE_URL);
    setOrCreateCanonical(SITE_URL);
  }, []);

  const handleSearch = (query: string, location: string) => {
    onSearchTransfer(query, location);
    onNavigate('companies');
  };

  const handleFilterClick = (filter: string) => {
    if (filter === 'weddings') {
      onNavigate('wedding-catering');
    } else if (filter === 'tacos' || filter === 'truck') {
      onNavigate('taco-catering');
    } else {
      onCategoryFilterTransfer(filter);
      onNavigate('companies');
    }
  };

  const featuredCaterers = ALL_COMPANIES.slice(0, 4);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-linear-to-b from-amber-500/10 via-amber-500/5 to-transparent pt-10 pb-0 px-4 sm:px-6 lg:px-8 border-b border-gray-200 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center pb-8 sm:pb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-800" aria-hidden="true" />
            Independent Greater LA Catering Guide &amp; Estimator
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Los Angeles Catering Cost Calculator
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto leading-relaxed">
            Estimate what catering costs per guest for your headcount, then search the directory of independent caterers, private chefs and taco bars across Downtown LA, Beverly Hills, West Hollywood, Culver City, Santa Monica, Burbank, Glendale, Pasadena, Inglewood, Long Beach and the South Bay.
          </p>

          <DualSearchBar
            onSearch={handleSearch}
            onFilterClick={handleFilterClick}
          />
        </div>

        {/*
          One photograph, two crops. The phone crop is a tighter band of the same
          table so the spread still reads at 390px; the desktop crop is wider. Both
          are the same picture, loaded eagerly because this is the first thing on
          the page, and the aspect ratio is fixed in CSS so nothing shifts as it
          loads. Photo: Pexels #25916392, Jonathan Borba, Pexels License.
        */}
        <picture className="block -mx-4 sm:-mx-6 lg:-mx-8">
          <source media="(max-width: 639px)" srcSet="/images/hero-table-780.jpg" />
          <img
            src="/images/hero-table-2400.jpg"
            alt="Overhead view of a long catering spread on a wooden table: sliced cured meats, cheese cubes, bread rolls, olives, strawberries, grapes and, in the middle, a glass bowl of shaved cheese and radish."
            width={2400}
            height={675}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block w-full h-auto object-cover object-center aspect-[2.6/1] sm:aspect-[3.56/1] max-h-[380px]"
          />
        </picture>
      </section>

      {/* Main Estimator Section */}
      <section id="estimator" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Instant Los Angeles Event Cost Calculator
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Calculate benchmark planning estimates for weddings, corporate luncheons, private parties, and taco bars.
          </p>
        </div>

        <CostEstimator onNavigate={onNavigate} />
      </section>

      {/* Event-type paths for the broad "catering Los Angeles" intent */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Catering in Los Angeles by event type</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
            Estimate first if budget is the question. If the event type is already fixed, start with the companies that
            list that work in their categories, their stated service styles and any price they publish.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              ['/wedding-catering', 'Wedding catering in Los Angeles', `${WEDDING_STATS.caterers} wedding caterers, formats, published prices and quote questions.`],
              ['/corporate-catering', 'Corporate catering in Los Angeles', 'Office lunches, drop-off, full service and published per-person prices.'],
              ['/taco-catering', 'Taco catering in Los Angeles', 'Taco carts, trucks and bars with guest minimums and starting prices.'],
              ['/companies', 'Catering companies in Los Angeles', `All ${DIRECTORY_STATS.companies} directory companies by category, service style and area.`],
            ].map(([href, title, detail]) => (
              <a
                key={href}
                href={href}
                className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 hover:border-amber-300 hover:bg-amber-50/60 transition"
              >
                <span className="block text-sm font-bold text-gray-900 mb-1">{title}</span>
                <span className="block text-xs text-gray-700 leading-relaxed">{detail}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Taco Calculator Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TacoCalculator onExploreTacoCaterers={() => onNavigate('taco-catering')} />
      </section>

      {/* Featured Caterers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-6 pb-2 border-b border-gray-200 gap-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Featured Los Angeles Caterers</h2>
            <p className="text-xs text-gray-600">Independent culinary providers across Greater LA</p>
          </div>
          <a
            href={viewPath('companies')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('companies');
            }}
            className="text-xs font-semibold text-amber-800 hover:text-amber-900 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>View all directory listings</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredCaterers.map((caterer) => {
            const categorySummary = caterer.categories
              .map((cat) => CATEGORY_LABELS[cat] || cat)
              .join(' • ');

            return (
              <article
                key={caterer.id}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="text-gray-600 font-medium truncate">{categorySummary}</span>
                    {caterer.priceLevel && (
                      <span className="font-bold text-amber-800 shrink-0">{caterer.priceLevel}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-1 line-clamp-1">
                    {caterer.name}
                  </h3>
                  <p className="text-xs text-gray-600 flex items-center gap-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">{caterer.area}</span>
                  </p>
                  <p className="text-xs text-gray-700 line-clamp-2 mb-4 leading-relaxed">
                    {caterer.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {caterer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-sm text-xs font-medium bg-amber-50 text-amber-950 border border-amber-200/70"
                      >
                        {tagLabel(tag)}
                      </span>
                    ))}
                  </div>
                  {caterer.url ? (
                    <a
                      href={companyLink(caterer.url)} data-company={caterer.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold transition"
                    >
                      <span>Visit Website</span>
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
                      Claim Listing
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pricing Guide & FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs space-y-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-amber-700" aria-hidden="true" />
              <span>How Los Angeles Catering is Priced</span>
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              Most caterers quote per person, then add charges for service, staffing, rentals, delivery, and taxes.
              The calculator above uses planning benchmarks by event type so you can budget before requesting formal quotes.
            </p>
            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                <span className="font-bold text-gray-900">&bull; Guest count:</span>
                <span className="basis-full grow min-w-0">Larger groups often adjust the per-person structure, and many caterers set minimum guest thresholds.</span>
              </li>
              <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                <span className="font-bold text-gray-900">&bull; Menu &amp; service style:</span>
                <span className="basis-full grow min-w-0">Drop-off food trays differ substantially from live taco bars, interactive stations, or multi-course plated dinners with servers.</span>
              </li>
              <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                <span className="font-bold text-gray-900">&bull; Los Angeles logistics:</span>
                <span className="basis-full grow min-w-0">Venue kitchen facilities, bar permits, travel across Greater LA corridors, and setup or breakdown fees affect final totals.</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-700" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  How is catering per-person pricing structured in Los Angeles?
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Pricing depends on menu format, ingredient sourcing, staffing, and service style—ranging from casual drop-off or taco setups to full-service corporate buffets and plated weddings. Always verify current per-person terms directly with each caterer.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  Is the estimate an official quote?
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  No. It is a planning benchmark tool. A caterer provides a formal quote after reviewing your menu selections, venue kitchen access, event date, and headcount.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  How do I get a catering quote in Los Angeles?
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Pick two or three caterers from the directory and send each of them the same five things: the date and serving
                  time, the venue name and full address, the headcount with your guarantee deadline, the service style you want,
                  and your dietary counts and budget. Ask for per-guest price, staffing, service charge and gratuity as separate
                  lines so the quotes can be compared.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  Do you provide the food or catering directly?
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  No. We are an independent directory, portion estimator, and resource hub. You work and contract directly with the catering company you select.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  What questions should I ask an LA caterer before booking?
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Confirm per-person pricing, minimum guest counts, staffing fees, rental dinnerware, travel or parking fees, deposit and cancellation terms, and dietary or allergy accommodations.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Getting a Catering Quote in Los Angeles</h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                The calculator gives you a planning number. A caterer&rsquo;s quote is a different document, and it comes back more
                accurate the more you put in the first message. Send these five things to every caterer you shortlist:
              </p>
              <ul className="space-y-2.5 text-sm text-gray-700 mb-3">
                <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                  <span className="font-bold text-gray-900">&bull; Date and serving time:</span>
                  <span className="basis-full grow min-w-0">A Saturday in June is a different price from a Tuesday in February, and the serving window sets the staffing.</span>
                </li>
                <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                  <span className="font-bold text-gray-900">&bull; Venue name and full address:</span>
                  <span className="basis-full grow min-w-0">The address sets the travel fee, and the venue sets the loading access and what cooking is allowed indoors.</span>
                </li>
                <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                  <span className="font-bold text-gray-900">&bull; Headcount and guarantee deadline:</span>
                  <span className="basis-full grow min-w-0">Most contracts charge for the guaranteed number whether or not everyone attends, so ask for a small overage instead of inflating it.</span>
                </li>
                <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                  <span className="font-bold text-gray-900">&bull; Service style:</span>
                  <span className="basis-full grow min-w-0">Drop-off, buffet, a live taco cart, or plated with servers. Each one is priced on a different basis.</span>
                </li>
                <li className="flex flex-wrap items-start gap-x-2 min-w-0">
                  <span className="font-bold text-gray-900">&bull; Dietary counts and your budget per person:</span>
                  <span className="basis-full grow min-w-0">Vegetarian and vegan counts, allergies, and the number you are actually working to.</span>
                </li>
              </ul>
              <p className="text-sm text-gray-700 leading-relaxed">
                Then ask each caterer for the same four lines back, per-guest price, staffing, service charge and gratuity, so the
                quotes can be compared on equal terms. Two quotes that look $30 apart per head are often the same price once only
                one of them includes the last two.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={viewPath('catering-costs')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catering-costs');
                }}
                className="inline-block px-5 py-2.5 rounded-lg bg-gray-900 text-white font-bold text-xs hover:bg-gray-800 transition cursor-pointer"
              >
                Full Catering Cost Breakdown &rarr;
              </a>
              <a
                href={viewPath('companies')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('companies');
                }}
                className="inline-block px-6 py-2.5 rounded-lg bg-gray-900 text-white font-bold text-xs hover:bg-gray-800 transition cursor-pointer"
              >
                Browse Full Los Angeles Catering Directory &rarr;
              </a>
              <a
                href={viewPath('wedding-catering')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('wedding-catering');
                }}
                className="inline-block px-5 py-2.5 rounded-lg bg-amber-50 text-amber-950 border border-amber-300 font-bold text-xs hover:bg-amber-100 transition cursor-pointer"
              >
                Wedding Catering in Los Angeles &rarr;
              </a>
              <a
                href={viewPath('corporate-catering')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('corporate-catering');
                }}
                className="inline-block px-5 py-2.5 rounded-lg bg-amber-50 text-amber-950 border border-amber-300 font-bold text-xs hover:bg-amber-100 transition cursor-pointer"
              >
                Corporate Catering Guide &rarr;
              </a>
              <a
                href={viewPath('taco-catering')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('taco-catering');
                }}
                className="inline-block px-5 py-2.5 rounded-lg bg-amber-50 text-amber-950 border border-amber-300 font-bold text-xs hover:bg-amber-100 transition cursor-pointer"
              >
                Explore Taco Catering &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
