/**
 * Los Angeles catering published-price report.
 *
 * Counts and rows are derived from the directory data at build time so the
 * report cannot drift from the listings it describes. A company counts as
 * publishing a price when its directory record carries a structured `price`
 * or, for taco providers, a `startingPrice`. Price levels ($, $$, $$$) do
 * not count: they are bands, not published figures.
 *
 * Checked against the directory data on REPORT_CHECKED. When the underlying
 * listings are re-checked against company sites, update that date.
 */
import { ALL_COMPANIES, TACO_PROVIDERS } from './caterers';
import { companyPath } from './companyPages';

export const REPORT_PATH = '/catering-cost-report';
export const REPORT_CHECKED = '2026-12-22';
export const REPORT_CHECKED_LABEL = '22 December 2026';

export interface ReportPriceRow {
  company: string;
  path: string;
  /** Numeric amount, for sorting only. */
  amount: number;
  published: string;
  condition: string;
}

const money = (amount: number): string =>
  `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

const structuredRows: ReportPriceRow[] = ALL_COMPANIES.flatMap((company) =>
  company.price
    ? [
        {
          company: company.name,
          path: companyPath(company),
          amount: company.price.amount,
          published: `${company.price.qualifier ? `${company.price.qualifier} ` : ''}${money(company.price.amount)} ${company.price.unit}`,
          condition: company.price.note ?? 'As published in the directory listing.',
        },
      ]
    : []
);

const tacoStartingRows: ReportPriceRow[] = TACO_PROVIDERS.flatMap((provider) => {
  if (!provider.startingPrice) return [];
  const amount = Number(provider.startingPrice.replace(/[^0-9.]/g, ''));
  return [
    {
      company: provider.name,
      path: companyPath(provider),
      amount,
      published: `from $${amount.toLocaleString('en-US')} per person`,
      condition: provider.minGuests
        ? `Taco catering starting price in the directory listing, ${provider.minGuests}-guest minimum.`
        : 'Taco catering starting price in the directory listing.',
    },
  ];
});

/** Per-person figures: structured per-person prices plus taco starting prices. */
export const REPORT_PER_PERSON_ROWS: ReportPriceRow[] = [
  ...structuredRows.filter((row) => row.published.endsWith('per person')),
  ...tacoStartingRows,
].sort((a, b) => a.amount - b.amount || a.company.localeCompare(b.company));

/** Published figures in other units. A company here may also appear above. */
export const REPORT_OTHER_UNIT_ROWS: ReportPriceRow[] = structuredRows
  .filter((row) => !row.published.endsWith('per person'))
  .sort((a, b) => a.amount - b.amount || a.company.localeCompare(b.company));

const publisherIds = new Set<string>([
  ...ALL_COMPANIES.filter((company) => company.price).map((company) => company.id),
  ...TACO_PROVIDERS.filter((provider) => provider.startingPrice).map((provider) => provider.id),
]);

export const REPORT_STATS = {
  companies: ALL_COMPANIES.length,
  publishers: publisherIds.size,
  nonPublishers: ALL_COMPANIES.length - publisherIds.size,
  perPersonFigures: REPORT_PER_PERSON_ROWS.length,
  otherUnitFigures: REPORT_OTHER_UNIT_ROWS.length,
  lowestPerPerson: REPORT_PER_PERSON_ROWS[0],
  highestPerPerson: REPORT_PER_PERSON_ROWS[REPORT_PER_PERSON_ROWS.length - 1],
};

export const REPORT_FAQ = [
  {
    question: 'How many Los Angeles caterers publish their prices?',
    answer: `In this directory, ${REPORT_STATS.publishers} of ${REPORT_STATS.companies} listed companies carry a published price figure in their listing, checked on ${REPORT_CHECKED_LABEL}. ${REPORT_STATS.perPersonFigures} of those figures are per person; the rest are per item, per tray, per box, a minimum booking or a per-project figure. The other ${REPORT_STATS.nonPublishers} listings publish no figure and quote per event.`,
  },
  {
    question: 'What is the cheapest published catering price per person in Los Angeles?',
    answer: `The lowest per-person figure in the directory is ${REPORT_STATS.lowestPerPerson.published} from ${REPORT_STATS.lowestPerPerson.company} (${REPORT_STATS.lowestPerPerson.condition}) The highest is ${REPORT_STATS.highestPerPerson.published} from ${REPORT_STATS.highestPerPerson.company} (${REPORT_STATS.highestPerPerson.condition}) The spread reflects service format, not quality, and no ranking is implied.`,
  },
  {
    question: 'Can these figures be cited as the average catering price in Los Angeles?',
    answer:
      'No. Most listed companies publish no price, and the published figures belong to specific menus and formats with stated conditions. They are starting points that exclude sales tax, service charge, gratuity, staff, rentals and delivery unless the company says otherwise, so they cannot describe an average LA caterer.',
  },
];
