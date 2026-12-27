import React from 'react';
import { DishPhotoStrip } from '../components/DishPhotoStrip';
import { ArrowRight, Calculator, ExternalLink, FileText, Info, Users } from 'lucide-react';
import { SEO } from '../routes';
import {
  COST_SOURCES,
  EXTRA_CHARGES,
  PUBLISHED_TABLES,
  STYLE_BANDS,
} from '../data/cateringCosts';
import {
  REPORT_CHECKED_LABEL,
  REPORT_FAQ,
  REPORT_OTHER_UNIT_ROWS,
  REPORT_PATH,
  REPORT_PER_PERSON_ROWS,
  REPORT_STATS,
} from '../data/cateringCostReport';
import type { ReportPriceRow } from '../data/cateringCostReport';

interface CateringCostReportPageProps {
  onNavigate: (view: string) => void;
}

const money = (value: number): string => `$${value.toLocaleString('en-US')}`;
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const SourceLink: React.FC<{ id: string }> = ({ id }) => {
  const source = COST_SOURCES.find((entry) => entry.id === id);
  if (!source) return null;
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-amber-800 hover:underline"
    >
      {source.name}
      <ExternalLink className="w-3 h-3" aria-hidden="true" />
    </a>
  );
};

const PriceTable: React.FC<{ rows: ReportPriceRow[]; priceHeading: string }> = ({ rows, priceHeading }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[560px] text-left border-collapse table-fixed">
      <thead>
        <tr className="border-b border-gray-300">
          <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Company</th>
          <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">{priceHeading}</th>
          <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">Conditions as published</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={`${row.company}-${row.published}`} className="border-b border-gray-100 align-top">
            <th scope="row" className="py-3 pr-3 text-sm font-bold text-left">
              <a href={row.path} className="text-gray-900 hover:text-amber-800 hover:underline">
                {row.company}
              </a>
            </th>
            <td className="py-3 pr-3 text-xs font-semibold text-amber-900">{row.published}</td>
            <td className="py-3 text-xs text-gray-700">{row.condition}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const CateringCostReportPage: React.FC<CateringCostReportPageProps> = ({ onNavigate }) => {
  const internalLink = (view: string, label: string) => (
    <a
      href={viewPath(view)}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(view);
      }}
      className="font-bold text-amber-800 hover:underline"
    >
      {label}
    </a>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <DishPhotoStrip heading="Dishes from caterers in this report" companyIds={['310-catering', 'acasa-food-truck', 'chaumont-vegan']} />
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <FileText className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Published-price report &middot; checked {REPORT_CHECKED_LABEL}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Only {REPORT_STATS.publishers} of {REPORT_STATS.companies} LA Caterers Publish a Price
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed mb-4">
          Los Angeles Catering Experts is a local directory of catering companies across Los Angeles County. It does
          not take bookings; readers contact companies directly. This report counts how many of the{' '}
          {REPORT_STATS.companies} listed companies publish a price figure in their listing, and shows every figure
          with the conditions attached to it.
        </p>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed">
          The answer, checked on {REPORT_CHECKED_LABEL}: {REPORT_STATS.publishers} publish a figure and{' '}
          {REPORT_STATS.nonPublishers} publish none. {REPORT_STATS.perPersonFigures} figures are per person, running
          from {REPORT_STATS.lowestPerPerson.published} to {REPORT_STATS.highestPerPerson.published}. That spread
          says more about service format than about quality, and no ranking is implied.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Publish a price</p>
            <p className="text-lg font-extrabold text-gray-900">
              {REPORT_STATS.publishers} of {REPORT_STATS.companies}
            </p>
            <p className="text-[11px] text-gray-600">listed companies, any unit</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Per-person figures</p>
            <p className="text-lg font-extrabold text-gray-900">{REPORT_STATS.perPersonFigures}</p>
            <p className="text-[11px] text-gray-600">
              {REPORT_STATS.lowestPerPerson.published} to {REPORT_STATS.highestPerPerson.published}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Publish no price</p>
            <p className="text-lg font-extrabold text-gray-900">{REPORT_STATS.nonPublishers}</p>
            <p className="text-[11px] text-gray-600">quote per event instead</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            onClick={() => onNavigate('catering-costs')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-amber-400" aria-hidden="true" />
            Costs by service style and headcount
          </button>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            Browse all {REPORT_STATS.companies} listed caterers
          </button>
        </div>
      </div>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What this report is, and its limits</h2>
        <ul className="space-y-3">
          {[
            'Every figure below is a price a company or a named source publishes itself, recorded in the directory data as checked on the date above. Nothing here is a blended average, an estimate of ours, or a quote.',
            `Only ${REPORT_STATS.publishers} of the ${REPORT_STATS.companies} listed companies publish a price figure at all, so this sample cannot describe "the average LA caterer" and must not be cited that way.`,
            'Published per-person figures are starting points ("from" / "starting at") for specific menus with stated conditions. They exclude sales tax, service charge, gratuity, staff, rentals and delivery unless the company says otherwise.',
            'A price level ($, $$, $$$) does not count as a published price in this report. It is a rough band, not a figure a company publishes.',
            'Prices change. Anyone citing this report should link this page and re-check the company site before relying on a figure.',
          ].map((line) => (
            <li key={line} className="flex gap-2.5 text-xs sm:text-sm leading-relaxed text-gray-700">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Published per-person prices ({REPORT_STATS.perPersonFigures})
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Sorted by figure, lowest first, with each condition kept attached. The lowest figures are taco-cart and
          package formats; the highest are a delivered buffet with a 20-guest minimum and a five-course holiday
          dinner. Company names link to their directory profiles.
        </p>
        <PriceTable rows={REPORT_PER_PERSON_ROWS} priceHeading="Published price" />
        <p className="mt-2 text-[11px] text-gray-500 sm:hidden">Swipe the table sideways to see every column.</p>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Published prices in other units ({REPORT_STATS.otherUnitFigures})
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Per item, per tray, per box, a minimum booking and a per-project figure. A company can appear in both
          tables; it is counted once in the {REPORT_STATS.publishers} above.
        </p>
        <PriceTable rows={REPORT_OTHER_UNIT_ROWS} priceHeading="Published price" />
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Service-style planning bands</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          These bands are quoted from the named sources linked against each row, not from the {REPORT_STATS.companies}{' '}
          listed companies. The 50-guest column is arithmetic on the band, before tax, service charge, gratuity and
          rentals. Full headcount tables live on the {internalLink('catering-costs', 'catering costs page')}.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Service style</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Per guest</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">50 guests</th>
                <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">Sources</th>
              </tr>
            </thead>
            <tbody>
              {STYLE_BANDS.map((band) => (
                <tr key={band.id} className="border-b border-gray-100 align-top">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">{band.style}</th>
                  <td className="py-3 pr-3 text-xs font-semibold text-amber-900 whitespace-nowrap">
                    {money(band.low)} to {money(band.high)}
                    {band.openEnded ? '+' : ''}
                  </td>
                  <td className="py-3 pr-3 text-xs font-semibold text-gray-800 whitespace-nowrap">
                    {money(band.low * 50)} to {money(band.high * 50)}
                    {band.openEnded ? '+' : ''}
                  </td>
                  <td className="py-3 text-xs text-gray-700">
                    {band.sourceIds.map((id, index) => (
                      <React.Fragment key={id}>
                        {index > 0 ? ', ' : ''}
                        <SourceLink id={id} />
                      </React.Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-8 mt-8">
          {PUBLISHED_TABLES.map((table) => (
            <div key={table.sourceId}>
              <p className="text-sm font-bold text-gray-900 mb-1">
                <SourceLink id={table.sourceId} />
              </p>
              <p className="text-xs text-gray-600 mb-3">{table.caption}</p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left border-collapse table-fixed">
                  <thead>
                    <tr className="border-b border-gray-300">
                      {table.head.map((cell) => (
                        <th key={cell} scope="col" className="py-2 pr-3 text-[11px] font-bold uppercase tracking-wide text-gray-500">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        {row.map((cell, index) => (
                          <td
                            key={`${row[0]}-${index}`}
                            className={`py-2 pr-3 text-xs ${index === 0 ? 'font-semibold text-gray-900' : 'text-gray-700'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Charges that sit on top of the per-guest price</h2>
        <ul className="space-y-3">
          {EXTRA_CHARGES.map((charge) => (
            <li key={charge.label} className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
              <span>
                <span className="font-semibold text-gray-900">{charge.label}. </span>
                {charge.detail} <SourceLink id={charge.sourceId} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Methodology</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3 max-w-3xl">
          The count is taken from the directory&rsquo;s own listing data: a company counts as publishing a price when
          its record carries a structured price figure or, for taco providers, a starting price. Every figure is
          shown with the unit and conditions recorded with it, and unlike formats are never averaged together. The
          service-style bands come from the named external sources linked above, not from the listed companies.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
          This edition was checked on {REPORT_CHECKED_LABEL}. The report is reissued only after the underlying
          directory data is re-checked against company sites, and the checked date on this page changes with each
          edition.
        </p>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">How to cite this report</h2>
        <blockquote className="border-l-4 border-amber-500 bg-amber-50 rounded-r-xl p-4 text-sm text-gray-800 leading-relaxed">
          &ldquo;Los Angeles Catering Experts, published-price report, checked {REPORT_CHECKED_LABEL}:{' '}
          {REPORT_STATS.publishers} of {REPORT_STATS.companies} listed LA caterers publish a price figure; published
          per-person starting prices run from {REPORT_STATS.lowestPerPerson.published} (
          {REPORT_STATS.lowestPerPerson.company}) to {REPORT_STATS.highestPerPerson.published} (
          {REPORT_STATS.highestPerPerson.company}).&rdquo;
        </blockquote>
        <p className="text-xs text-gray-600 mt-3">
          Link: https://losangelescateringexperts.com{REPORT_PATH}
        </p>
      </section>

      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Report questions</h2>
        <div className="space-y-5">
          {REPORT_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">Embed the cost calculator</h2>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4 max-w-2xl">
          Planning a wedding or event in Los Angeles? You can add our catering cost calculator to your own page.
          It uses the published price brackets from this report and updates instantly as guests change.
        </p>
        <pre className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-[11px] sm:text-xs text-gray-800 overflow-x-auto whitespace-pre-wrap break-all">{`<iframe src="https://losangelescateringexperts.com/embed/calculator.html" width="100%" height="560" style="border:0;max-width:600px" loading="lazy" title="Los Angeles Catering Cost Calculator"></iframe>`}</pre>
      </section>

      <section className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Next step</h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 max-w-2xl">
          Use the published figures as floors for the formats they belong to, then ask each caterer on your shortlist
          for the same lines in writing: per-guest price, staffing, service charge and gratuity.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Open the cost calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('taco-catering')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            Compare taco catering
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('wedding-catering')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            Wedding caterers and published prices
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
