import React from 'react';
import {
  ArrowRight,
  Calculator,
  DollarSign,
  ExternalLink,
  Film,
  Info,
  MapPin,
  Receipt,
  TrendingDown,
  Users,
} from 'lucide-react';
import { CostEstimator } from '../components/CostEstimator';
import { COST_SOURCES, STYLE_BANDS } from '../data/cateringCosts';
import {
  COST_DRIVERS,
  COST_LOS_ANGELES_FAQ,
  EVENT_TYPE_PRICES,
  WORKED_EXCLUDED,
  WORKED_GUESTS,
  WORKED_LINES,
} from '../data/cateringCostLosAngeles';
import { SEO } from '../routes';

interface CateringCostLosAngelesPageProps {
  onNavigate: (view: string) => void;
}

/** Real URL for a view, from the route table the app already routes with. */
const viewPath = (view: string): string => (SEO[view] ?? SEO.calculator).path;

const money = (value: number): string => `$${value.toLocaleString('en-US')}`;

const sourceById = (id: string) => COST_SOURCES.find((source) => source.id === id);

const SourceLink: React.FC<{ id: string; comma?: boolean }> = ({ id, comma }) => {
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
      {comma ? ',' : ''}
    </a>
  );
};

const workedLow = WORKED_LINES.reduce((total, line) => total + line.low, 0);
const workedHigh = WORKED_LINES.reduce((total, line) => total + line.high, 0);

const USED_SOURCE_IDS = ['zerocater', 'kanteen', 'tacomell', 'tacoman', 'bestfoodtrucks', 'cateringfinder', 'cdtfa'];

export const CateringCostLosAngelesPage: React.FC<CateringCostLosAngelesPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero: the calculator comes next, before any of the explanation */}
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
                href={viewPath('catering-costs')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catering-costs');
                }}
                className="hover:text-amber-700 hover:underline"
              >
                Catering costs
              </a>
            </li>
            <li aria-hidden="true">&rsaquo;</li>
            <li className="font-semibold text-gray-700" aria-current="page">
              Los Angeles
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 mb-3">
          <Receipt className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Catering cost &middot; Los Angeles County
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          How Much Does Catering Cost in Los Angeles?
        </h1>
        <p className="text-sm sm:text-base text-gray-700 max-w-3xl leading-relaxed">
          Run your own numbers first. The published per-guest brackets, a worked example for {WORKED_GUESTS} guests and
          the six things that move the price are underneath.
        </p>
      </div>

      {/* Estimator, straight after the heading */}
      <section id="estimator" className="scroll-mt-24">
        <CostEstimator onNavigate={onNavigate} />
      </section>

      {/* Per guest, by event type */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Per-guest prices by event type</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Two numbers per row, and they measure different things. The first is the single planning rate our estimator
          multiplies by your guest count. The second is the bracket Los Angeles caterers and catering guides publish for
          the formats that event type usually uses, linked in the table below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EVENT_TYPE_PRICES.map((row) => (
            <article key={row.id} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
              <h3 className="text-sm font-bold text-gray-900 leading-snug mb-3">{row.name}</h3>

              <div className="flex items-baseline justify-between gap-3 border-b border-gray-200 pb-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Our estimator</span>
                <span className="text-lg font-extrabold text-amber-900 whitespace-nowrap">
                  ${row.estimatorRate}
                  <span className="text-[10px] font-semibold text-gray-500"> / guest</span>
                </span>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">Published bracket</p>
              <p className="text-xs text-gray-700 leading-relaxed">{row.publishedBracket}</p>

              <p className="mt-3 text-xs text-gray-700 leading-relaxed border-t border-gray-200 pt-3">{row.estimatorCovers}</p>
              {row.caveat && <p className="mt-1.5 text-[11px] leading-snug text-gray-500">{row.caveat}</p>}
            </article>
          ))}
        </div>

        <p className="text-[11px] text-gray-500 mt-4 leading-relaxed max-w-3xl">
          The estimator column is this site&rsquo;s own planning rate, not a market figure, and it is the number the
          calculator above starts from. Change the event type there and you can see what each rate produces for your own
          headcount.
        </p>
      </section>

      {/* Per guest, by service style */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">What catering costs per guest, by service style</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          These are planning brackets published by the sources named against each row, not quotes. The same ingredients
          cost five times as much when they arrive plated with captains and china as when they arrive on a taco cart,
          which is why the style column, not the menu column, decides most of the bill.
        </p>

        <div className="overflow-hidden">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="py-2 pr-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                  Service style and what the price covers
                </th>
                <th scope="col" className="w-[92px] sm:w-[150px] py-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                  Per guest
                </th>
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
                          <SourceLink id={id} comma={index < band.sourceIds.length - 1} />
                          {index < band.sourceIds.length - 1 ? ' ' : ''}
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
      </section>

      {/* Worked example */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          What {WORKED_GUESTS} guests costs, line by line
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-2 max-w-3xl">
          A staffed buffet for {WORKED_GUESTS} guests, built from the published brackets above. Every line is arithmetic
          on a number a named source publishes, and the total is the sum of the lines, not a separate estimate.
        </p>
        <p className="text-xs text-gray-500 leading-relaxed mb-5 max-w-3xl">
          Change the service style to a taco bar and the food line drops to $1,300 to $2,500 for the same headcount. The
          charges around it fall with it, because service charge and gratuity are percentages of the food line.
        </p>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="hidden sm:flex sm:items-center sm:gap-4 px-4 py-2 bg-gray-50 border-b border-gray-200">
            <span className="flex-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">Line and how it is worked out</span>
            <span className="w-[170px] text-right text-[10px] font-bold uppercase tracking-wider text-gray-500">Low to high</span>
          </div>

          {WORKED_LINES.map((line) => (
            <div key={line.label} className="px-4 py-3 border-b border-gray-100 sm:flex sm:items-start sm:gap-4">
              <div className="sm:flex-1">
                <p className="text-sm font-bold text-gray-900">{line.label}</p>
                <p className="mt-0.5 text-xs text-gray-700">{line.basis}</p>
                <p className="mt-1 text-[11px] leading-snug text-gray-600">
                  <span className="font-semibold text-gray-700">Source: </span>
                  {line.sourceIds
                    ? line.sourceIds.map((id, index) => (
                        <React.Fragment key={id}>
                          <SourceLink id={id} comma={index < line.sourceIds!.length - 1} />
                          {index < line.sourceIds!.length - 1 ? ' ' : ''}
                        </React.Fragment>
                      ))
                    : line.source}
                  {line.sourceNote && <span className="text-gray-500">, {line.sourceNote}</span>}
                </p>
              </div>
              <p className="mt-1.5 sm:mt-0 sm:w-[170px] sm:text-right text-sm font-bold text-amber-900 whitespace-nowrap">
                {money(line.low)} to {money(line.high)}
              </p>
            </div>
          ))}

          <div className="bg-gray-900 px-4 py-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
            <p className="text-sm font-extrabold text-white">Total before sales tax</p>
            <p className="mt-1 sm:mt-0 sm:text-right text-white">
              <span className="text-base font-extrabold">
                {money(workedLow)} to {money(workedHigh)}
              </span>
              <span className="block text-[11px] font-semibold text-gray-300">
                ${(workedLow / WORKED_GUESTS).toFixed(2)} to ${(workedHigh / WORKED_GUESTS).toFixed(2)} per guest
              </span>
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-2">Not in that total</p>
          <ul className="space-y-1.5">
            {WORKED_EXCLUDED.map((item) => (
              <li key={item} className="flex gap-2 text-xs leading-relaxed text-gray-700">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Six drivers */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Six things that move the price</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          Each of these changes the number by more than swapping one dish for another. The figure under each heading is
          the one to ask about when a quote comes back higher than you expected.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COST_DRIVERS.map((driver) => (
            <article key={driver.id} className="rounded-xl border border-gray-200 bg-gray-50/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 mb-2">
                <h3 className="text-sm font-bold text-gray-900 leading-snug">{driver.name}</h3>
                <span className="shrink-0 text-xs font-extrabold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 whitespace-nowrap">
                  {driver.figure}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed mb-2">{driver.detail}</p>
              <p className="text-[11px] leading-snug text-gray-600">
                <span className="font-semibold text-gray-700">Source: </span>
                {driver.sourceIds ? (
                  driver.sourceIds.map((id, index) => (
                    <React.Fragment key={id}>
                      <SourceLink id={id} comma={index < driver.sourceIds!.length - 1} />
                      {index < driver.sourceIds!.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  ))
                ) : (
                  driver.source
                )}
                {driver.fromEstimator && <span className="text-gray-500"> (planning figures, not a market range)</span>}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ: estimate against quote */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Estimate or quote: what the difference costs you</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-6 max-w-3xl">
          The number on this page is a planning estimate. The number a caterer sends you is a quote, and the gap between
          them is made of specific lines you can ask about before you sign.
        </p>
        <div className="space-y-5">
          {COST_LOS_ANGELES_FAQ.map((entry) => (
            <div key={entry.question} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{entry.question}</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Where the numbers come from */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Where these numbers come from</h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-5 max-w-3xl">
          Every bracket on this page traces to one of these pages. None of them is a directory of ours, and none paid to
          be cited.
        </p>
        <ol className="space-y-3">
          {USED_SOURCE_IDS.map((id, index) => {
            const source = sourceById(id);
            if (!source) return null;
            return (
              <li key={id} className="text-xs leading-relaxed text-gray-700">
                <span className="font-semibold text-gray-900">
                  {index + 1}. {source.name}.
                </span>{' '}
                {source.note}{' '}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-800 hover:underline break-all"
                >
                  {source.url}
                </a>
              </li>
            );
          })}
        </ol>
        <p className="text-[11px] text-gray-500 mt-5 leading-relaxed">
          Ranges were read from those pages on 11 December 2026 and are the sources&rsquo; own published brackets for
          2026. Caterers change prices, and a bracket is not a quote: the only number that counts is the one on a written
          quote for your date.
        </p>
      </section>

      {/* Directory */}
      <section className="bg-gray-900 rounded-2xl p-6 sm:p-8 text-white">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Now find a caterer who works in your part of LA</h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5 max-w-2xl">
          The directory lists Los Angeles caterers with the area they cover, the formats they run and, where a company
          publishes one, its own per-person price. Ask three of them for the same eight lines and compare those, not the
          headline number.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={viewPath('companies')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('companies');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Browse the LA caterer directory
          </a>
          <a
            href={viewPath('catering-costs')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catering-costs');
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-bold transition cursor-pointer"
          >
            <Receipt className="w-4 h-4" aria-hidden="true" />
            Catering costs by service style and headcount
          </a>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-xs">
        <h2 className="text-base font-bold text-gray-900 mb-4">Related pages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
            href={viewPath('taco-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('taco-catering');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <TrendingDown className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Taco catering in Los Angeles
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              The cheapest format on this page. What carts, bars and trucks cost, and how portions are planned.
            </span>
          </a>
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
              Office lunches, client dinners and crew meals: drop-off against full service, and what changes.
            </span>
          </a>
          <a
            href={viewPath('film-set-catering')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('film-set-catering');
            }}
            className="group rounded-xl border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50/40 transition"
          >
            <span className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-1">
              <Film className="w-4 h-4 text-amber-700" aria-hidden="true" />
              Film set catering in Los Angeles
            </span>
            <span className="block text-xs text-gray-600 leading-relaxed">
              What a shoot day costs per meal and per crew size, and the LA caterers who list production work.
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
              The calculator from the top of this page, with the directory search underneath it.
            </span>
          </a>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4">
          <a
            href="#estimator"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline"
          >
            Back to the estimator
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
