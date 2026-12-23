import React from 'react';
import { ArrowRight, Calculator, ExternalLink, Flame, MapPin, Tag, Users } from 'lucide-react';
import { DishList, PriceTag } from '../components/VendorDetails';
import { AREA_PAGES, type AreaPage } from '../data/areaPages';
import { tagLabel } from '../data/tagLabels';
import { SEO } from '../routes';
import { companyLink } from '../lib/companyLink';
import { companyPath } from '../data/companyPages';
import { CompanyPhotoFigure } from '../components/CompanyPhoto';
import { photoFor } from '../data/companyPhotos';

interface AreaCateringPageProps {
  area: AreaPage;
  onNavigate: (view: string) => void;
}

/**
 * One page per neighbourhood, driven entirely by src/data/areaPages.ts.
 *
 * The caterers on the page are the listings whose own coverage line names the
 * area, so the page cannot claim a company that does not serve it. Adding a
 * page means adding a definition, not a component.
 */
export const AreaCateringPage: React.FC<AreaCateringPageProps> = ({ area, onNavigate }) => {
  const otherAreas = AREA_PAGES.filter((page) => page.id !== area.id);

  const priceRange = (() => {
    if (area.perPersonFigures.length === 0) return 'None published';
    const amounts = area.perPersonFigures.map((figure) => figure.amount);
    const low = Math.min(...amounts);
    const high = Math.max(...amounts);
    const money = (value: number) => (Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`);
    return low === high ? money(low) : `${money(low)} to ${money(high)}`;
  })();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <MapPin className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          {`Catering in ${area.name} · Los Angeles County`}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          {`Catering in ${area.name}`}
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed">{area.intro}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Directory listings</p>
            <p className="text-lg font-extrabold text-gray-900">{area.total}</p>
            <p className="text-[11px] text-gray-600">
              {`${area.companies.length} compan${area.companies.length === 1 ? 'y' : 'ies'} · ${area.tacoProviders.length} taco cart${area.tacoProviders.length === 1 ? '' : 's'}`}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Per-person prices</p>
            <p className="text-lg font-extrabold text-gray-900">{priceRange}</p>
            <p className="text-[11px] text-gray-600">
              {area.perPersonFigures.length === 0
                ? 'no listing here publishes one'
                : `published by ${area.perPersonFigures.length} of ${area.total} listings`}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Listed for</p>
            <p className="text-sm font-extrabold text-gray-900 leading-snug">
              {area.categories.length > 0
                ? area.categories.map((entry) => entry.label).join(', ')
                : 'No categories listed'}
            </p>
            <p className="text-[11px] text-gray-600">from each listing&rsquo;s own categories</p>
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
            href="#area-caterers"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            See the {area.total} listings for {area.shortName}
          </a>
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Listings are compiled from public information. Not ranked, not rated, not paid for, and not booked through
          this site. No caterer supplied the wording on this page.
        </p>
      </div>

      {/* What the listings cover */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What the {area.total} listings cover in {area.shortName}
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Each count below comes from the categories on the listings that name {area.name} in their own coverage, so it
          describes who actually advertises the work, not who we would like to have.
        </p>
        <div className="flex flex-wrap gap-2">
          {area.categories.map((entry) => (
            <span
              key={entry.label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-950 border border-amber-200"
            >
              <Tag className="w-3 h-3 text-amber-700" aria-hidden="true" />
              {entry.label} ({entry.count})
            </span>
          ))}
        </div>
      </section>

      {/* Directory cards */}
      <section
        id="area-caterers"
        className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Caterers that name {area.shortName}</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Every company below carries {area.name} in its coverage line in this site&rsquo;s directory. Contact each one
          directly for menus, availability and a quote.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {area.companies.map((company) => (
            <article
              key={company.id}
              className="rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
            >
              <CompanyPhotoFigure photo={photoFor(company.id)} companyName={company.name} />
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200">
                    Directory company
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

                <PriceTag price={company.price} />
                <DishList dishes={company.dishes} label="Dishes on their menu" />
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
                  <a href={companyPath(company)} className="text-[11px] font-bold text-amber-800 hover:underline">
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

        {area.tacoProviders.length > 0 && (
          <>
            <h3 className="text-lg font-bold text-gray-900 mt-8 mb-2">
              Taco carts and trucks that cover {area.shortName}
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
              These operators cook on site rather than dropping trays. The minimum guest count and starting figure are
              the ones each operator publishes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {area.tacoProviders.map((provider) => (
                <article
                  key={provider.id}
                  className="rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-900 border border-orange-200">
                        <Flame className="w-3 h-3" aria-hidden="true" />
                        {provider.category.includes('truck') ? 'Taco truck' : 'On-site taco cart'}
                      </span>
                      {provider.startingPrice && (
                        <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded-sm">
                          From {provider.startingPrice}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-gray-900 mb-1 leading-snug">
                      <a
                        href={companyLink(provider.url)} data-company={provider.name}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-amber-800 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{provider.name}</span>
                        <ExternalLink className="w-3 h-3 text-gray-500" aria-hidden="true" />
                      </a>
                    </h4>

                    <p className="text-[11px] text-gray-600 flex items-start gap-1 mb-2">
                      <MapPin className="w-3 h-3 text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{provider.area}</span>
                    </p>

                    <p className="text-xs text-gray-700 leading-relaxed mb-3">{provider.description}</p>

                    {provider.specialty && (
                      <p className="text-[11px] bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-gray-700 mb-3">
                        <span className="font-semibold text-gray-900">Signature:</span> {provider.specialty}
                      </p>
                    )}

                    {typeof provider.minGuests === 'number' && (
                      <p className="text-[11px] text-gray-600 mb-2">Minimum {provider.minGuests} guests</p>
                    )}

                    <DishList dishes={provider.dishes} label="Dishes on their menu" />
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <a href={companyPath(provider)} className="text-[11px] font-bold text-amber-800 hover:underline">
                      Listing in the directory
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {area.tacoProviders.length === 0 && (
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">No taco cart in the directory names {area.shortName}</h3>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">
              That is a gap in the directory rather than a claim that none exist. The taco catering page lists every
              operator on the site with the areas each one covers, so you can see who actually travels here.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('taco-catering')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
            >
              Taco carts and trucks in Los Angeles
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* Local detail */}
      {area.sections.map((section) => (
        <section key={section.heading} className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">{section.heading}</h2>
          <div className="space-y-3 max-w-3xl">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-sm text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.links && section.links.length > 0 && (
              <ul className="flex flex-col gap-2 pt-1">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline"
                    >
                      {link.label}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* Cost */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What the listings publish about price in {area.shortName}
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          This site does not publish a price for a caterer. The only figures shown are the ones a vendor puts on its own
          site, and most Los Angeles caterers quote per event instead.
        </p>

        {area.perPersonFigures.length > 0 ? (
          <ul className="space-y-2 mb-6 max-w-3xl">
            {area.perPersonFigures.map((figure) => (
              <li key={figure.name} className="flex flex-wrap items-baseline gap-2 text-sm text-gray-700">
                <span className="font-semibold text-gray-900">{figure.name}</span>
                <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2 py-0.5">
                  {figure.label}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
            None of the {area.total} listings for {area.shortName} publishes a per-person figure. Ask each one for a
            quote with your date, headcount and venue in the first message, and expect the answer to depend on all three.
          </p>
        )}

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 max-w-3xl">
          <h3 className="text-sm font-bold text-gray-900 mb-2">Planning ranges instead of quotes</h3>
          <p className="text-xs text-gray-700 leading-relaxed mb-4">
            The cost pages use planning ranges by service style and headcount, and the estimator turns those into a
            total for your guest count. They are estimates, not quotes, and they do not include tax, service charge or
            gratuity.
          </p>
          <div className="flex flex-col gap-2">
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
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
            >
              Catering costs by service style and headcount
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catering-cost-los-angeles')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:underline cursor-pointer"
            >
              Per-guest catering prices in Los Angeles
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">{`Catering in ${area.shortName}: questions`}</h2>
        <div className="space-y-5">
          {area.faqResolved.map((entry) => (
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
          Put your headcount into the estimator to get a planning total, then shortlist three caterers from the list
          above and ask each of them the same questions: date, venue, kitchen access, staffing and what the quote leaves
          out.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            Open the catering directory
          </button>
          <button
            type="button"
            onClick={() => onNavigate('corporate-catering')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            Corporate catering in Los Angeles
          </button>
          <button
            type="button"
            onClick={() => onNavigate('taco-catering')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            Taco catering in Los Angeles
          </button>
          <button
            type="button"
            onClick={() => onNavigate('list-your-business')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            List your business
          </button>
        </div>

        {otherAreas.length > 0 && (
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Catering in other areas</p>
            <div className="flex flex-wrap gap-3">
              {otherAreas.map((page) => (
                <a
                  key={page.id}
                  href={page.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(page.id);
                  }}
                  className="text-xs font-semibold text-amber-300 hover:text-amber-200 hover:underline"
                >
                  {page.name} &rarr;
                </a>
              ))}
              <a
                href={SEO.companies.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('companies');
                }}
                className="text-xs font-semibold text-amber-300 hover:text-amber-200 hover:underline"
              >
                All Los Angeles caterers &rarr;
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
