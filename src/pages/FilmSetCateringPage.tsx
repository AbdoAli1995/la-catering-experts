import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Camera,
  Check,
  Clock,
  Coffee,
  DollarSign,
  ExternalLink,
  Film,
  Info,
  MapPin,
  Truck,
  Users,
} from 'lucide-react';
import { ALL_COMPANIES } from '../data/caterers';
import { tagLabel } from '../data/tagLabels';
import { PriceTag } from '../components/VendorDetails';
import { FILM_GROUPS_WITH_CATERERS } from '../data/filmCaterers';
import {
  CHOOSING_QUESTIONS,
  CREW_ESTIMATES,
  FILM_AREAS,
  FILM_FAQ,
  FILM_SOURCES,
  MEAL_RATES,
  NOT_IN_QUOTE,
  PRICE_FACTORS,
  VENDOR_GROUPS,
} from '../data/filmSetCatering';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';
import { companyPath } from '../data/companyPages';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { photoFor } from '../data/companyPhotos';

interface FilmSetCateringPageProps {
  onNavigate: (view: string) => void;
}

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const sourceById = (id: string) => FILM_SOURCES.find((source) => source.id === id);

const SourceLink: React.FC<{ id: string }> = ({ id }) => {
  const source = sourceById(id);
  if (!source) return null;

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-amber-800 hover:underline"
    >
      {source.name}
      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
    </a>
  );
};

const USED_SOURCE_IDS = ['toolsforfilm', 'ouioui', 'yummy', 'touchofparadise'];

export const FilmSetCateringPage: React.FC<FilmSetCateringPageProps> = ({ onNavigate }) => {
  const filmCatererCount = FILM_GROUPS_WITH_CATERERS.reduce((total, group) => total + group.caterers.length, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
            <li>
              <a
                href={viewPath('calculator')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('calculator');
                }}
                className="hover:text-amber-700 hover:underline"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">&rsaquo;</li>
            <li>
              <a
                href={viewPath('corporate-catering')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('corporate-catering');
                }}
                className="hover:text-amber-700 hover:underline"
              >
                Corporate &amp; crew catering
              </a>
            </li>
            <li aria-hidden="true">&rsaquo;</li>
            <li className="font-semibold text-gray-700" aria-current="page">
              Film set catering
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <Film className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Film &amp; TV production &middot; Los Angeles County
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Film Set Catering in Los Angeles
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed">
          Feeding a crew is catering to a clock someone else controls: a call time, a six hour meal rule and a break that
          moves when a setup runs long. This page sets out what a shoot day needs, what it costs per head and per crew
          size from prices Los Angeles caterers and a 2026 production guide publish, and the caterers in this directory
          who list film and TV work.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">All-in, per guest</p>
            <p className="text-lg font-extrabold text-gray-900">$22 to $95</p>
            <p className="text-[11px] text-gray-600">a published LA production estimate, 25 to 150 crew</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Lunch, per person</p>
            <p className="text-lg font-extrabold text-gray-900">$22</p>
            <p className="text-[11px] text-gray-600">the Los Angeles column of a 2026 crew catering guide</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Craft services</p>
            <p className="text-lg font-extrabold text-gray-900">$3 to $5</p>
            <p className="text-[11px] text-gray-600">per person per day, on top of the meals</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-400" aria-hidden="true" />
            Estimate a crew meal budget
          </button>
          <a
            href="#film-caterers"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition"
          >
            <Film className="w-4 h-4" aria-hidden="true" />
            Browse {filmCatererCount} LA film caterers
          </a>
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Every dollar figure on this page is a range published by a named source and linked where it is used, or a rate
          from the estimator on this site. None of them is a quote for your shoot, no caterer paid to be listed here, and
          none of them supplied these numbers to us.
        </p>
      </div>

      {/* What the job actually is */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What a shoot day actually needs</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          A production is not one catering job. It is a meal on a schedule, a table that stays open all day, and a set of
          people who cannot all eat at the same time. Splitting those three apart is what makes a quote comparable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">The meal, on the clock</h3>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              The first hot meal lands six hours after call, and a long day needs a second one six hours later. A
              12 hour day carries two meals and a day of 14 hours or more should budget three. The food has to hold
              at temperature when the break moves, which is the part of the job a restaurant does not do.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Coffee className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">Craft services, all day</h3>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              Coffee, fruit, snacks and cold drinks that stay out from call to wrap, including for units that cannot sit
              down. It is budgeted separately from the meals, at $3 to $5 a head a day in the guide cited below and
              higher in the LA craft packages that publish a price.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">Crew, cast and dietary tracks</h3>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              A talent table held apart from the crew line, and vegetarian, vegan, gluten-free and halal dishes labelled
              on the line so nobody has to ask. The headcount that gets catered is crew plus cast plus day players plus
              anyone else on set at the meal, not the number in the department list.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-gray-900">Base camp logistics</h3>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              Locations rarely have power, water or parking, so a production caterer brings heat, coolers and ice,
              tables, service ware and waste removal, and plans load-in around where base camp actually is rather than
              where the map says. Access is worked out with transportation before the shoot day, not at the gate.
            </p>
          </article>
        </div>
      </section>

      {/* Price drivers */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">The five things that decide the price</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Two production quotes that look $30 apart per head are usually not. One of them counts the second meal, the
          craft table, the attendants or the distance, and the other does not. These are the five lines to compare, each
          with the number that makes it concrete.
        </p>

        <div className="space-y-4">
          {PRICE_FACTORS.map((factor, index) => (
            <article key={factor.id} className="rounded-xl border border-gray-200 p-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold text-gray-900 leading-snug">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold mr-2 align-middle">
                    {index + 1}
                  </span>
                  {factor.name}
                </h3>
                <span className="shrink-0 self-start text-sm font-extrabold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                  {factor.figure}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed mb-2">{factor.detail}</p>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Source:{' '}
                {factor.sourceIds.map((id, sourceIndex) => (
                  <span key={id}>
                    {sourceIndex > 0 ? ' and ' : ''}
                    <SourceLink id={id} />
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* By crew count */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What it costs by crew size</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Two worked examples from the Tools for Film crew catering guide, kept as that guide prints them: a 20 person
          crew on a two meal day, and a 60 person commercial on a three meal day, each before contingency and sales tax.
          They are here to show how far the per-person figure moves with the length of the day.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="w-[92px] py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                  Crew
                </th>
                <th scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                  All-in estimate
                </th>
                <th scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                  Per guest
                </th>
              </tr>
            </thead>
            <tbody>
              {CREW_ESTIMATES.map((row) => (
                <tr key={row.crew} className="border-b border-gray-100">
                  <th scope="row" className="py-3 pr-2 text-sm font-bold text-gray-900 text-left">
                    {row.crew}
                  </th>
                  <td className="py-3 pr-2 text-xs font-semibold text-gray-800">{row.total}</td>
                  <td className="py-3 pr-2 text-xs font-semibold text-gray-800 whitespace-nowrap">{row.perGuest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-700 leading-relaxed">
          Read from <SourceLink id="toolsforfilm" /> on 19 December 2026. The guide builds each day from per-head meal
          rates (breakfast $12 to $18, lunch $14 to $20, dinner or a second meal $18 to $28 in the high-cost column that
          covers Los Angeles) plus craft services at $3 to $5 a head, then adds a 15% contingency.
        </p>

        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Per person, per meal, in Los Angeles</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
            The same question from a production guide instead of a caterer: what a meal costs per head, by region. The
            Los Angeles and New York column is the one that applies here, so it sits next to the meal.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300">
                  <th scope="col" className="w-[110px] py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Meal
                  </th>
                  <th scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Los Angeles &amp; NY
                  </th>
                  <th scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Low / mid-cost regions
                  </th>
                </tr>
              </thead>
              <tbody>
                {MEAL_RATES.map((row) => (
                  <tr key={row.meal} className="border-b border-gray-100">
                    <th scope="row" className="py-3 pr-2 text-sm font-bold text-gray-900 text-left">
                      {row.meal}
                    </th>
                    <td className="py-3 pr-2 text-xs font-bold text-gray-900 whitespace-nowrap">{row.laNy}</td>
                    <td className="py-3 pr-2 text-xs text-gray-700 whitespace-nowrap">
                      {row.lowCost} / {row.midCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-700 leading-relaxed">
            Read from <SourceLink id="toolsforfilm" /> on 12 December 2026. That guide also notes that New York and Los
            Angeles run 15 to 30% above national averages, which is why the far column is the one to budget from. A 12
            hour day takes the lunch row and the second meal row, not one or the other.
          </p>
        </div>
      </section>

      {/* Published vendor prices */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What caterers publish themselves</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Four companies publish production or craft prices on their own sites. These are their figures, in their terms,
          read on 12 December 2026. A crew minimum and a lead time are part of the price, because a 12 crew unit pays
          more per head than a 60 crew unit at the same caterer.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {VENDOR_GROUPS.map((group) => (
            <article key={group.vendor} className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-1">{group.vendor}</h3>
              <p className="text-[11px] text-gray-500 mb-3">
                <SourceLink id={group.sourceId} />
              </p>
              <dl className="space-y-3">
                {group.rows.map((row) => (
                  <div key={row.what} className="border-t border-gray-100 pt-3 first:border-0 first:pt-0">
                    <dt className="text-xs text-gray-700 leading-relaxed">{row.what}</dt>
                    <dd className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-sm font-extrabold text-amber-900">{row.price}</span>
                      <span className="text-[11px] text-gray-500">{row.terms}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-gray-500 leading-relaxed">
          Prices change and a published figure is not a quote for your date. The same companies appear in the directory
          below, with the areas they cover.
        </p>
      </section>

      {/* What the quote leaves out */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What a production quote leaves out</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          The per-person price is the easy part to compare. These are the lines that turn a per-head number into the
          number on the cost report.
        </p>

        <ul className="space-y-3 mb-6">
          {NOT_IN_QUOTE.map((item) => (
            <li key={item} className="flex gap-2.5 text-xs text-gray-700 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-2">Use the estimator for the food line, then add the rest</h3>
          <p className="text-xs text-gray-700 leading-relaxed mb-3">
            The estimator on this site has four event types and none of them is a crew meal. The closest is the corporate
            drop-off rate at $35 a guest, which buys a buffet or drop-off spread with one server per 35 guests if you
            switch staffing on. Use it as a planning figure for one hot meal, then add the second meal, the craft table
            and any distance from the brackets above. It does not include tax, service charge or gratuity.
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
            className="mt-3 flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
          >
            Catering costs by service style and headcount
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Directory */}
      <section id="film-caterers" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Film and TV caterers in the Los Angeles directory
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Every company below is listed in this site&rsquo;s directory with film in its categories, grouped by the part of
          the county it publishes coverage for. Listings are compiled from public information and are not ranked, rated
          or paid for. Where a company publishes its own per-person price, the card shows it; where it does not, the card
          does not guess. Contact each caterer directly for menus, availability and a quote.
        </p>

        <div className="space-y-7">
          {FILM_GROUPS_WITH_CATERERS.map((group) => (
            <div key={group.id}>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-700">{group.label}</h3>
                <span className="text-[11px] font-semibold text-gray-500">({group.caterers.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.caterers.map((company) => (
                  <article
                    key={company.id}
              className="rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
            >
              <CompanyPhotoFigure photo={photoFor(company.id)} companyName={company.name} />
              <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200">
                          Film &amp; TV
                        </span>
                        {company.priceLevel && (
                          <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded-sm">
                            {company.priceLevel}
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-gray-900 mb-1 leading-snug">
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
                      </h4>

                      <p className="text-[11px] text-gray-600 flex items-start gap-1 mb-2">
                        <MapPin className="w-3 h-3 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{company.area}</span>
                      </p>

                      {company.price && <PriceTag price={company.price} />}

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
                        <p className="text-xs text-gray-700 leading-relaxed mb-3">{company.description}</p>
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {company.tags.slice(0, 3).map((tag) => (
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
            </div>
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
            onClick={() => onNavigate('corporate-catering')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Office lunches and corporate catering, priced and explained
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Format by crew size */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Matching the format to your crew size</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Crew size and day length decide the format before the menu does. The published minimums on this page are the
          constraint: Oui Oui French Catering carries a 20 crew minimum on live stations and 15 on drop-off boxes, so a
          small unit is usually choosing between drop-off and boxed formats, while a full crew can staff stations and a
          second meal. Where a caterer in the directory publishes no minimum, it varies by caterer and shoot date.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Small unit, under 20 crew</h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              Drop-off boxes and a craft table are the formats with published minimums low enough to clear. Confirm the
              delivery window against call time, because there is no attendant to hold food if the meal break moves.
            </p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Standard crew, 20 to 60</h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              Live stations and a staffed hot line open up at the published 20 crew minimum. Budget the second meal on a
              12 hour day and craft services on top of the meals, not inside them.
            </p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Large crew, 60 and up</h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              Throughput and base camp logistics decide the price: serving lines, power and water, parking for the truck,
              and how cast, background and day players are counted in the guarantee.
            </p>
          </article>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a href="/catering/burbank" className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline">
            Catering in Burbank, near the studios
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a href="/catering/culver-city" className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline">
            Catering in Culver City
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a href="/companies?style=drop-off&category=film" className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline">
            Film caterers with drop-off service
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Checklist */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">How to choose a production caterer</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Most caterers in Los Angeles can put good food on a table. What separates them is what happens at the loading
          dock, at the count deadline, and when the AD pushes lunch by half an hour. Take these questions into the first
          call.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHOOSING_QUESTIONS.map((group) => (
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
          One test that costs nothing: ask what the caterer would drop from the menu for a second meal at hour twelve on a
          night shoot. A caterer who answers specifically has done it before.
        </p>
      </section>

      {/* Areas */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Where film and TV catering gets delivered</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          Coverage is per caterer and per date, and the address matters more than the city: a stage in Burbank and a
          location shoot past Santa Clarita are different jobs for the same truck. These are the areas the film caterers
          in this directory publish coverage for.
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {FILM_AREAS.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 text-gray-800 border border-gray-200"
            >
              {area}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            Browse caterers by area in the directory
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('taco-catering')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Taco carts and taco bars for a crew meal
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Film set catering questions</h2>
        <div className="space-y-5">
          {FILM_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Where every number came from</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          The prices on this page were read on 12 December 2026. Caterers change prices, and a published bracket is not a
          quote: the only number that counts is the one on a written proposal for your shoot dates.
        </p>
        <ol className="space-y-3">
          {USED_SOURCE_IDS.map((id) => {
            const source = sourceById(id);
            if (!source) return null;
            return (
              <li key={id} className="text-xs text-gray-700 leading-relaxed">
                <SourceLink id={id} />
                <span className="block text-[11px] text-gray-500 mt-0.5">{source.note}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-5 flex gap-2 text-[11px] text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            This site is a directory and a calculator. It does not cater, does not take bookings, and has no clients of
            its own to point at.
          </span>
        </p>
      </section>

      {/* Next steps */}
      <section className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Next step</h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 max-w-2xl">
          Put the crew count into the estimator for a planning figure, then shortlist three production caterers and ask
          each of them the same questions from the checklist above, including the second meal and the craft table.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Estimate a crew meal budget
          </button>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            Open the catering directory
          </button>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-base font-bold text-gray-900 mb-4">Related pages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={viewPath('corporate-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('corporate-catering');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <Users className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Corporate catering in Los Angeles
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              Office lunches, client dinners and crew meals: drop-off against full service, and what the extra charges are.
            </span>
          </a>
          <a
            href={viewPath('catering-costs')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-costs');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <DollarSign className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Catering costs by service style and headcount
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              Per-guest brackets for every service style, totals for 20 to 200 guests, and the fees that sit on top.
            </span>
          </a>
          <a
            href={viewPath('catering-cost-los-angeles')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-cost-los-angeles');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <DollarSign className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Catering cost in Los Angeles, by event type
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              Per-guest prices for corporate events, weddings, private parties and taco bars, with a worked example.
            </span>
          </a>
          <a
            href={viewPath('taco-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('taco-catering');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <Coffee className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Taco catering in Los Angeles
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              The cheapest format in this market. What carts, bars and trucks cost, and how portions are planned.
            </span>
          </a>
          <a
            href={viewPath('companies')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('companies');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <MapPin className="w-4 h-4 text-amber-700" aria-hidden="true" />
              The LA caterer directory
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              Every caterer in the directory, filtered by category and by the area they cover.
            </span>
          </a>
          <a
            href={viewPath('calculator')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('calculator');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <Calculator className="w-4 h-4 text-amber-700" aria-hidden="true" />
              The full cost estimator
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              Per-guest rate times headcount, with staffing, bar and rentals switched on or off.
            </span>
          </a>
        </div>
      </section>
    </div>
  );
};
