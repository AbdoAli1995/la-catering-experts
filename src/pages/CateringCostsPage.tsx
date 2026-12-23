import React from 'react';
import { DishPhotoStrip } from '../components/DishPhotoStrip';
import { Calculator, ArrowRight, ExternalLink, Info, MapPin, Users } from 'lucide-react';
import { CostEstimator } from '../components/CostEstimator';
import { SEO } from '../routes';
import {
  COST_FAQ,
  COST_SOURCES,
  EXTRA_CHARGES,
  GUEST_COUNTS,
  PUBLISHED_TABLES,
  STYLE_BANDS,
  VENDOR_PRICES,
  WEDDING_CATERER_PRICES,
  WEDDING_GUEST_COUNTS,
} from '../data/cateringCosts';
import { REPORT_STATS } from '../data/cateringCostReport';
import { WEDDING_STATS } from '../data/weddingCaterers';

interface CateringCostsPageProps {
  onNavigate: (view: string) => void;
}

const money = (value: number): string => `$${value.toLocaleString('en-US')}`;

/** Like money(), but keeps cents when a published floor has them ($18.99). */
const moneyExact = (value: number): string =>
  `$${value.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

/** The two service styles a wedding reception usually lands in. */
const weddingBands = STYLE_BANDS.filter((band) => band.id === 'buffet' || band.id === 'plated');

const sourceById = (id: string) => COST_SOURCES.find((source) => source.id === id);

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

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
      <ExternalLink className="w-3 h-3" aria-hidden="true" />
    </a>
  );
};

export const CateringCostsPage: React.FC<CateringCostsPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <DishPhotoStrip heading="Dishes from listed Los Angeles caterers" companyIds={['bite-catering', 'contemporary-catering', 'leos-tacos-truck']} />
      {/* Hero */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <Calculator className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Los Angeles catering prices &middot; 2026
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Catering Costs in Los Angeles, by Service Style and Headcount
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed mb-4">
          This page is the overview: what each service style costs per guest in Los Angeles, and what that works out to at
          20 to 200 guests. If you want the question answered by event type instead, with a worked example for 100 guests
          and the six things that move the price, that lives on its own page:{' '}
          <a
            href={viewPath('catering-cost-los-angeles')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-cost-los-angeles');
            }}
            className="font-bold text-amber-800 hover:underline"
          >
            per-guest prices by event type, with a worked example for 100 guests
          </a>
          .
        </p>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed mb-4">
          Between about $11 and $210 per guest, and the service style you pick moves that number more than the food does.
          A taco bar costs a fraction of a plated dinner made from the same ingredients, because one arrives with cooks and
          paper plates and the other arrives with captains, china and a clearing crew.
        </p>
        <p className="text-sm text-gray-700 max-w-3xl leading-relaxed">
          Every figure on this page comes from a named source, linked where it is used: Los Angeles caterers publishing
          their own brackets, a corporate catering guide with per-person rates by headcount, and booking data from 2,613
          food truck events. Nothing here is a blended average, and the only quotes are the ones a listed caterer publishes
          itself.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">Per guest, all styles</p>
            <p className="text-lg font-extrabold text-gray-900">$11 to $210+</p>
            <p className="text-[11px] text-gray-600">taco bar to plated full service</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">50 guests</p>
            <p className="text-lg font-extrabold text-gray-900">$600 to $4,000</p>
            <p className="text-[11px] text-gray-600">drop-off to buffet, before tax</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">On top of the food</p>
            <p className="text-lg font-extrabold text-gray-900">18% to 22%</p>
            <p className="text-[11px] text-gray-600">service charge, before tax and tip</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <a
            href="#estimator"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition"
          >
            <Calculator className="w-4 h-4 text-amber-400" aria-hidden="true" />
            Run your own numbers
          </a>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition cursor-pointer"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Browse LA caterers by area
          </button>
        </div>
      </div>

      {/* Per-person by style */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What catering costs per guest, by service style</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          These are planning brackets published by the sources named against each row, not quotes. Your own number lands
          inside a bracket depending on the menu, the headcount and the date.
        </p>

        <div className="overflow-hidden">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Service style and what the price covers</th>
                <th scope="col" className="w-[92px] sm:w-[150px] py-2 text-xs font-bold uppercase tracking-wide text-gray-500">Per guest</th>
              </tr>
            </thead>
            <tbody>
              {STYLE_BANDS.map((band) => (
                <tr key={band.id} className="border-b border-gray-100 align-top">
                  <th scope="row" className="py-3 pr-3 text-left font-normal">
                    <span className="block text-sm font-bold text-gray-900">{band.style}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-gray-700">{band.includes}</span>
                    {band.caveat && (
                      <span className="mt-1.5 block text-[11px] leading-snug text-gray-500">{band.caveat}</span>
                    )}
                    <span className="mt-1.5 block text-[11px] leading-snug text-gray-600">
                      <span className="font-semibold text-gray-700">Source: </span>
                      {band.sourceIds.map((id, index) => (
                        <React.Fragment key={id}>
                          {index > 0 ? ', ' : ''}
                          <SourceLink id={id} />
                        </React.Fragment>
                      ))}
                    </span>
                  </th>
                  <td className="py-3 text-sm font-bold text-amber-900 whitespace-nowrap">
                    {money(band.low)} to {money(band.high)}
                    {band.openEnded ? '+' : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Where two sources publish different brackets for the same style, the row shows the wider one and names both.
          Zerocater puts staffed buffets at $42 to $80 and plated service at $80 to $210+, and Kanteen puts buffets at $20
          to $35 and plated at $40 to $70; both are Los Angeles figures for a different mix of events.
        </p>

        <p className="mt-4 text-xs leading-relaxed text-gray-700">
          This page answers it by service style and headcount. For the same question answered by event type, with a worked
          example for 100 guests and the six things that move the price:{' '}
          <a
            href={viewPath('catering-cost-los-angeles')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-cost-los-angeles');
            }}
            className="font-bold text-amber-800 hover:underline"
          >
            how much does catering cost in Los Angeles, by event type &rarr;
          </a>
        </p>
      </section>

      {/* Totals by guest count */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What that works out to for 20, 30, 50, 100 and 200 guests
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-2 max-w-3xl">
          Each cell is the per-guest bracket above multiplied by the guest count. It is arithmetic on published ranges, not
          a quote, and it assumes the headcount clears the caterer&rsquo;s minimum and that nothing else is added.
        </p>
        <p className="text-xs text-gray-500 leading-relaxed mb-5 max-w-3xl">
          Every figure excludes sales tax, service charge, gratuity, rentals, bar and delivery. Per-guest rates usually fall
          as headcount grows, so read the 100 and 200 columns as the top of the range rather than the middle.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="w-[170px] py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Service style</th>
                {GUEST_COUNTS.map((count) => (
                  <th key={count} scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500 whitespace-nowrap">
                    {count} guests
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STYLE_BANDS.map((band) => (
                <tr key={band.id} className="border-b border-gray-100">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">
                    {band.style}
                  </th>
                  {GUEST_COUNTS.map((count) => (
                    <td key={count} className="py-3 pr-2 text-xs font-semibold text-gray-800 whitespace-nowrap">
                      {money(band.low * count)} to {money(band.high * count)}
                      {band.openEnded ? '+' : ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-gray-500 sm:hidden">
          Swipe the table sideways to see every guest count.
        </p>
      </section>

      {/* What other guides publish */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">The same question, as other guides answer it</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Two published tables, quoted as their authors wrote them, so you can check the brackets above against someone
          else&rsquo;s maths rather than take ours on trust.
        </p>

        <div className="space-y-8">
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

      {/* What LA caterers publish */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What Los Angeles caterers actually publish</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          {REPORT_STATS.publishers} of the {REPORT_STATS.companies} caterers in this directory publish a price figure of
          their own; the other {REPORT_STATS.nonPublishers} publish none and quote per event. The table below shows six
          of those published figures as examples, and they are the reason the taco row above starts so far below the
          rest. The full list, with every figure and its conditions, is in the published-price report linked under the
          table.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Caterer</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Published price</th>
                <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">What it buys</th>
              </tr>
            </thead>
            <tbody>
              {VENDOR_PRICES.map((row) => (
                <tr key={row.vendor} className="border-b border-gray-100">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">{row.vendor}</th>
                  <td className="py-3 pr-3 text-xs font-semibold text-amber-900">{row.published}</td>
                  <td className="py-3 text-xs text-gray-700">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            See every caterer and what they publish
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <a
            href="/catering-cost-report"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
          >
            Read the published-price report: how many LA caterers publish a price at all
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('taco-catering')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Compare taco catering prices
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <a
            href="/guides/how-many-tacos-per-person"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
          >
            How many tacos per person? Quantity guide by event type
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Wedding catering cost */}
      <section id="wedding-catering-cost" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Wedding catering cost in Los Angeles</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          There is no separate wedding price list. A reception is priced by the format you pick, so it lands in the same
          published brackets as the table at the top of this page: $20 to $80 per guest for a staffed buffet or chef
          stations, and $70 to $210 or more for plated full service with captains, china and a clearing crew. The
          format moves the number more than the word &ldquo;wedding&rdquo; does.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          The directory lists {WEDDING_STATS.caterers} caterers who take weddings. Only {WEDDING_CATERER_PRICES.length}{' '}
          of them publish any price at all, and none of those figures is published as a wedding package price &mdash;
          each one belongs to the menu or package
          named next to it. They are worth knowing as floors and minimums, not as reception quotes, so here they are
          with their conditions intact.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Wedding caterer</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Published price</th>
                <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">What it is published for</th>
              </tr>
            </thead>
            <tbody>
              {WEDDING_CATERER_PRICES.map((row) => (
                <tr key={row.vendor} className="border-b border-gray-100 align-top">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">{row.vendor}</th>
                  <td className="py-3 pr-3 text-xs font-semibold text-amber-900">{row.published}</td>
                  <td className="py-3 text-xs text-gray-700">{row.condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
          The other {WEDDING_STATS.caterers - WEDDING_CATERER_PRICES.length} wedding caterers in the directory publish
          no price. That is normal for full-service wedding
          work, where the venue, the rentals and the staffing plan decide the quote, but it means no honest page can
          give you one average wedding number for Los Angeles.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-8 mb-2">
          What that works out to for 50, 100 and 150 guests
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          The first two rows are the published buffet and plated brackets multiplied by the guest count. The rows under
          them are the published per-guest floors above, multiplied the same way, so read those as &ldquo;at
          least&rdquo; for the menus they belong to. Bone Kettle is not in this table: its $3,500 is a flat minimum
          booking, the same at any of these guest counts. Every figure excludes service charge, gratuity, sales tax,
          rentals, bar and delivery.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="w-[230px] py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Basis</th>
                {WEDDING_GUEST_COUNTS.map((count) => (
                  <th key={count} scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-wide text-gray-500 whitespace-nowrap">
                    {count} guests
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weddingBands.map((band) => (
                <tr key={band.id} className="border-b border-gray-100">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">
                    {band.style}
                    <span className="block text-[11px] font-normal text-gray-500">
                      published bracket, {money(band.low)} to {money(band.high)}
                      {band.openEnded ? '+' : ''} per guest
                    </span>
                  </th>
                  {WEDDING_GUEST_COUNTS.map((count) => (
                    <td key={count} className="py-3 pr-2 text-xs font-semibold text-gray-800 whitespace-nowrap">
                      {money(band.low * count)} to {money(band.high * count)}
                      {band.openEnded ? '+' : ''}
                    </td>
                  ))}
                </tr>
              ))}
              {WEDDING_CATERER_PRICES.filter((row) => row.perGuestLow !== undefined).map((row) => (
                <tr key={row.vendor} className="border-b border-gray-100">
                  <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">
                    {row.vendor}
                    <span className="block text-[11px] font-normal text-gray-500">
                      {row.published}
                      {row.perGuestHigh !== undefined ? `, tiers to ${money(row.perGuestHigh)} per person` : ''}
                    </span>
                  </th>
                  {WEDDING_GUEST_COUNTS.map((count) => (
                    <td key={count} className="py-3 pr-2 text-xs font-semibold text-gray-800 whitespace-nowrap">
                      {row.perGuestHigh !== undefined
                        ? `${moneyExact((row.perGuestLow ?? 0) * count)} to ${moneyExact(row.perGuestHigh * count)}`
                        : `from ${moneyExact((row.perGuestLow ?? 0) * count)}`}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-gray-500 sm:hidden">
          Swipe the table sideways to see every guest count.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-8 mb-2">
          What a wedding per-guest price usually leaves out
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4 max-w-3xl">
          A per-guest price covers the menu or package it is attached to, and whatever staffing and equipment that
          package says it includes &mdash; nothing more by default. On a staffed reception, budget separately for the
          lines below, and get each one in writing before you compare two quotes. The{' '}
          <a href="#service-charge" className="font-bold text-amber-800 hover:underline">
            service charge section below
          </a>{' '}
          works through the percentages on a $1,000 food subtotal.
        </p>
        <ul className="space-y-3">
          <li className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <span className="font-semibold text-gray-900">Service charge. </span>
              Commonly 18% to 22% of the food and beverage subtotal when staff are involved. It is not automatically
              gratuity, and some caterers bundle the two into one line while others add gratuity separately.
            </span>
          </li>
          <li className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <span className="font-semibold text-gray-900">Gratuity, if separate. </span>
              15% to 20% on top of the service charge when the quote carries both lines, which is why two quotes can
              look far apart and be the same price.
            </span>
          </li>
          <li className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <span className="font-semibold text-gray-900">Sales tax. </span>
              Charged at the rate for the venue or delivery address, which differs between cities in Los Angeles
              County, so the same menu is taxed differently in different venues.
            </span>
          </li>
          <li className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <span className="font-semibold text-gray-900">Staff, rentals, bar and delivery. </span>
              Servers at $40 to $60 an hour each, plus china, glassware, linen and bar service, are separate lines
              unless the package names them. A venue with no kitchen or a long load-in can add to all of them.
            </span>
          </li>
        </ul>

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href="/wedding-catering"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition"
          >
            <Users className="w-4 h-4 text-amber-400" aria-hidden="true" />
            See all {WEDDING_STATS.caterers} wedding caterers
          </a>
          <a
            href="#estimator"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-sm font-bold transition"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Estimate your reception total
          </a>
          <a
            href={viewPath('calculator')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('calculator');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 text-sm font-bold transition"
          >
            Open the cost calculator
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Extra charges */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What sits on top of the per-guest price</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          The per-person number is rarely the whole bill. These are the lines a Los Angeles caterer publishes, so you can
          put two quotes side by side and compare the same things.
        </p>

        <ul className="space-y-3">
          {EXTRA_CHARGES.map((charge) => (
            <li key={charge.label} className="flex gap-2.5 text-xs leading-relaxed text-gray-700">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
              <span>
                <span className="font-semibold text-gray-900">{charge.label}. </span>
                {charge.detail}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Service charge explained */}
      <section id="service-charge" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          The catering service charge in Los Angeles, explained
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          When staff are involved, Los Angeles caterers commonly add a service charge of 18% to 22% of the food and
          beverage subtotal. It is not automatically gratuity: some caterers bundle service charge and gratuity into one
          line, some add gratuity separately, and drop-off orders with no staff on site may carry neither. Sales tax is
          separate again and is charged at the rate for the delivery address, which differs between cities in the county.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">On a $1,000 food subtotal</th>
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">Rate</th>
                <th scope="col" className="py-2 text-xs font-bold uppercase tracking-wide text-gray-500">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">Service charge</th>
                <td className="py-3 pr-3 text-xs text-gray-700">18% to 22%</td>
                <td className="py-3 text-xs font-semibold text-gray-800">$180 to $220</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">Gratuity, if separate</th>
                <td className="py-3 pr-3 text-xs text-gray-700">15% to 20%</td>
                <td className="py-3 text-xs font-semibold text-gray-800">$150 to $200</td>
              </tr>
              <tr className="border-b border-gray-100">
                <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">Sales tax</th>
                <td className="py-3 pr-3 text-xs text-gray-700">Rate for the delivery address</td>
                <td className="py-3 text-xs font-semibold text-gray-800">Varies by city</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-3 text-sm font-bold text-gray-900 text-left">Total before tax, both fees separate</th>
                <td className="py-3 pr-3 text-xs text-gray-700">33% to 42% on top</td>
                <td className="py-3 text-xs font-semibold text-gray-800">$1,330 to $1,420</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed">
          Worked example only, on the published ranges above. The estimator below can add these fees to your own total as
          optional checkboxes so the range you budget with matches the lines on a real quote.
        </p>
      </section>

      {/* Estimator */}
      <section id="estimator" className="scroll-mt-24">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Put your own numbers in</h2>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl mx-auto">
            The calculator uses the same per-guest logic as the tables above, with staffing, bar and rentals added on. It
            gives you a planning total in seconds, and it is not a quote.
          </p>
        </div>
        <CostEstimator onNavigate={onNavigate} />
      </section>

      {/* FAQ */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Catering cost questions</h2>
        <div className="space-y-5">
          {COST_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Where these numbers come from</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Every bracket on this page is traceable to one of these pages. None of them is a directory of ours, and none paid
          to be cited.
        </p>
        <ol className="space-y-3">
          {COST_SOURCES.map((source, index) => (
            <li key={source.id} className="text-xs leading-relaxed text-gray-700">
              <span className="font-semibold text-gray-900">
                {index + 1}. {source.name}.
              </span>{' '}
              {source.note}{' '}
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-amber-800 hover:underline break-all">
                {source.url}
              </a>
            </li>
          ))}
        </ol>
        <p className="text-[11px] text-gray-500 mt-5 leading-relaxed">
          Ranges were read from those pages on 11 December 2026 and are the sources&rsquo; own published brackets for 2026.
          Caterers change prices, and a bracket is not a quote: the only number that counts is the one on a written quote
          for your date.
        </p>
      </section>

      {/* From brackets to a written quote */}
      <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">From these brackets to a written quote</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          A bracket is what a style of catering costs. A quote is what one caterer will charge you on one date. Send every
          caterer on your shortlist the same five things: the date and serving time, the venue name and full address, the
          headcount with your guarantee deadline, the service style you want, and your dietary counts and budget. Ask for the
          same four lines back, per-guest price, staffing, service charge and gratuity, so two quotes can be compared on equal
          terms instead of one being $30 per head cheaper by leaving two of them out.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          For a conference or convention, the venue&rsquo;s rules on open flame and its dock schedule decide the format before the
          menu does. See{' '}
          <a
            href={viewPath('taco-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('taco-catering');
            }}
            className="font-bold text-amber-800 hover:underline"
          >
            taco catering for conventions and conferences
          </a>
          , and pick the caterers themselves from the{' '}
          <a
            href={viewPath('companies')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('companies');
            }}
            className="font-bold text-amber-800 hover:underline"
          >
            Los Angeles catering directory
          </a>
          .
        </p>
      </section>

      {/* Next steps */}
      <section className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Next step</h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 max-w-2xl">
          Pick the service style you actually want, estimate the total, then shortlist three caterers and ask each of them
          for the same four lines: per-guest price, staffing, service charge and gratuity.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onNavigate('corporate-catering')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            Corporate catering in Los Angeles
          </button>
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Back to the estimator
          </button>
          <a
            href={(SEO['film-set-catering'] ?? SEO.calculator).path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('film-set-catering');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            Film set &amp; production catering in Los Angeles
          </a>
        </div>
      </section>
    </div>
  );
};
