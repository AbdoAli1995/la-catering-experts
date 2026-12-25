import React from 'react';
import { ArrowLeft, ArrowRight, Calculator, ExternalLink, MapPin } from 'lucide-react';
import { formatPrice } from '../components/VendorDetails';
import { CATEGORY_LABELS, companyEstimatePath, companyPath, publishedGuestPrice, relatedCompanies } from '../data/companyPages';
import { photoFor } from '../data/companyPhotos';
import { companyLink } from '../lib/companyLink';
import type { CateringCompany } from '../types';

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700';

const STYLE_LABELS: Record<string, string> = {
  'drop-off': 'Drop-off',
  'full-service': 'Full service',
  buffet: 'Buffet',
  'boxed-lunch': 'Boxed lunch',
};

const CATEGORY_PATHS: Record<string, string> = {
  weddings: '/wedding-catering',
  corporate: '/corporate-catering',
  tacos: '/taco-catering',
  film: '/film-set-catering',
};

export function CompanyPage({ company }: { company: CateringCompany }) {
  const photo = photoFor(company.id);
  const photoDish = photo?.dish.trim();
  const related = relatedCompanies(company);
  const guestPrice = publishedGuestPrice(company);
  const usePublishedRate = Boolean(guestPrice);
  const detailRows = [
    company.serviceStyles?.length
      ? ['Service style stated in listing', company.serviceStyles.map((style) => STYLE_LABELS[style] ?? style).join(', ')]
      : null,
    company.specialty ? ['Specialty', company.specialty] : null,
    company.minGuests ? ['Published guest minimum', `${company.minGuests} guests`] : null,
    company.tags.length ? ['Listing tags', company.tags.join(', ')] : null,
  ].filter((row): row is [string, string] => Boolean(row));

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-600">
        <a href="/companies" className={`inline-flex items-center gap-2 font-semibold text-amber-800 underline underline-offset-4 ${focus}`}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Catering directory
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{company.name}</span>
      </nav>

      <div className={`grid items-start gap-5 ${photo ? 'md:grid-cols-[1.08fr_1fr]' : ''}`}>
        <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-800">Los Angeles catering directory</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 wrap-break-word sm:text-4xl">{company.name}</h1>
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-gray-700">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
            <span><span className="font-semibold">Service area:</span> {company.area}</span>
          </p>
          <ul aria-label="Catering categories" className="mt-4 flex flex-wrap gap-2">
            {company.categories.map((category) => (
              <li key={category}>
                {CATEGORY_PATHS[category] ? (
                  <a href={CATEGORY_PATHS[category]} className={`inline-block rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-900 hover:border-amber-600 hover:underline ${focus}`}>
                    {CATEGORY_LABELS[category] ?? category}
                  </a>
                ) : (
                  <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-900">
                    {CATEGORY_LABELS[category] ?? category}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {company.description && <p className="mt-5 text-sm leading-relaxed text-gray-700 sm:text-base">{company.description}</p>}
          {(company.price || guestPrice) && (
            <section className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4" aria-label="Published price">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-900">Published price</p>
              <p className="mt-1 font-bold text-gray-900">{formatPrice(company.price ?? guestPrice!)}</p>
              {(company.price?.note ?? guestPrice?.note) && <p className="mt-1 text-sm text-gray-700">{company.price?.note ?? guestPrice?.note}</p>}
              <p className="mt-2 text-xs text-gray-700">Confirm current pricing and terms with the caterer. This is not a quote.</p>
            </section>
          )}
          {detailRows.length > 0 && (
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {detailRows.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-gray-500">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-relaxed text-gray-900">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {company.url && (
              <a href={companyLink(company.url)} data-company={company.name} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800 ${focus}`}>
                Visit Official Website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <a href={companyEstimatePath(company)} className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-950 hover:bg-amber-100 ${focus}`}>
              <Calculator className="h-4 w-4" aria-hidden="true" /> {usePublishedRate ? 'Estimate with this rate' : 'Open cost calculator'}
            </a>
          </div>
        </div>

        {photo && (
          <figure className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
            <div className="relative">
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="eager" decoding="async" className="aspect-[4/3] w-full object-cover" />
              {photoDish && <div className="absolute inset-x-0 bottom-0 bg-gray-950/90 px-4 py-2.5 text-sm font-semibold leading-snug text-white">{photoDish}</div>}
            </div>
            <figcaption className="px-4 py-2.5 text-xs text-gray-600">
              <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer nofollow" className={`underline underline-offset-2 hover:text-amber-800 ${focus}`}>
                Photo: {company.name}
              </a>
            </figcaption>
          </figure>
        )}
      </div>

      <section className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8" aria-labelledby="signature-dishes">
        <h2 id="signature-dishes" className="text-xl font-bold text-gray-900 sm:text-2xl">Signature dishes</h2>
        {company.dishes?.length ? (
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {company.dishes.map((dish) => (
              <li key={dish.name} className="border-l-2 border-amber-300 pl-3 text-sm leading-relaxed text-gray-700">
                <span className="block font-semibold text-gray-900">{dish.name}</span>
                {dish.note && <span>{dish.note}</span>}
              </li>
            ))}
          </ul>
        ) : company.menuSections?.length ? (
          <>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {company.name} does not publish individual dish names on its own menu pages. The menu sections it does
              publish are listed below, exactly as its site organises them.
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {company.menuSections.map((section) => (
                <li key={section} className="border-l-2 border-amber-300 pl-3 text-sm font-semibold leading-relaxed text-gray-900">
                  {section}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-2 text-sm text-gray-700">No signature dishes are listed in the directory for this caterer. Check their official website for menus.</p>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-7" aria-labelledby="related-caterers">
          <h2 id="related-caterers" className="text-xl font-bold text-gray-900 sm:text-2xl">Related caterers</h2>
          <p className="mt-1 text-sm text-gray-600">Other directory listings with a shared service area or catering category.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((entry) => (
              <li key={entry.id}>
                <a href={companyPath(entry)} className={`flex h-full items-start justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 text-gray-900 hover:border-amber-500 hover:text-amber-800 ${focus}`}>
                  <div><p className="text-sm font-bold">{entry.name}</p><p className="mt-1 text-xs leading-relaxed text-gray-600">{entry.area}</p></div>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
