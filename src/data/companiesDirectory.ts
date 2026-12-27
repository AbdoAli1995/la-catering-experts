/**
 * Content and derived facts for the /companies directory page.
 *
 * Every number on the page is counted from the directory data at build time, so
 * a company added to src/data/caterers.ts changes the page instead of leaving a
 * stale figure in the copy. The price ranges are the ones this site already
 * publishes on /catering-costs, reused rather than restated, and they are
 * labelled as planning ranges wherever they appear.
 */
import { ALL_COMPANIES, TACO_PROVIDERS } from './caterers';
import { STYLE_BANDS } from './cateringCosts';
import type { StyleBand } from './cateringCosts';
import type { PublishedPrice } from '../types';

export interface DirectoryFaq {
  question: string;
  answer: string;
}

export interface ComparisonPoint {
  question: string;
  detail: string;
}

const band = (id: string): StyleBand => {
  const found = STYLE_BANDS.find((entry) => entry.id === id);
  if (!found) throw new Error(`companiesDirectory: no price band with id "${id}"`);
  return found;
};

const range = (entry: StyleBand): string =>
  `$${entry.low} to $${entry.high}${entry.openEnded ? '+' : ''} per guest`;

const perPersonPrices: PublishedPrice[] = ALL_COMPANIES.flatMap((company) => {
  if (company.price && company.price.unit.toLowerCase() === 'per person') return [company.price];
  const amount = Number(company.startingPrice?.replace(/[^0-9.]/g, ''));
  return company.startingPrice?.toLowerCase().includes('person') && Number.isFinite(amount) && amount > 0
    ? [{ amount, unit: 'per person', qualifier: 'from' }]
    : [];
});

const money = (amount: number): string => (Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`);

const lowestPrice = perPersonPrices.length > 0 ? Math.min(...perPersonPrices.map((price) => price.amount)) : null;
const highestPrice = perPersonPrices.length > 0 ? Math.max(...perPersonPrices.map((price) => price.amount)) : null;

export const DIRECTORY_STATS = {
  companies: ALL_COMPANIES.length,
  tacoProviders: TACO_PROVIDERS.length,
  corporate: ALL_COMPANIES.filter((company) => company.categories.includes('corporate')).length,
  weddings: ALL_COMPANIES.filter((company) => company.categories.includes('weddings')).length,
  tacos: ALL_COMPANIES.filter((company) => company.categories.includes('tacos')).length,
  film: ALL_COMPANIES.filter((company) => company.categories.includes('film')).length,
  breakfast: ALL_COMPANIES.filter((company) => company.categories.includes('breakfast')).length,
  vegan: ALL_COMPANIES.filter((company) => company.categories.includes('vegan')).length,
  withWebsite: ALL_COMPANIES.filter((company) => Boolean(company.url)).length,
  withDishes: ALL_COMPANIES.filter((company) => (company.dishes?.length ?? 0) > 0).length,
  withPriceLevel: ALL_COMPANIES.filter((company) => Boolean(company.priceLevel)).length,
  withPublishedPrice: perPersonPrices.length,
  lowestPrice,
  highestPrice,
  publishedPriceRange:
    lowestPrice !== null && highestPrice !== null
      ? `${money(lowestPrice)} to ${money(highestPrice)} per person`
      : 'no published per-person figures',
};

/** One line that opens the page, written for someone comparing caterers, not browsing a directory. */
export const DIRECTORY_INTRO =
  'Every company below is listed with the part of Los Angeles it covers, the work it says it does, and the price it publishes if it publishes one. Nothing here is ranked, rated or paid for, and the site does not take bookings. If you are starting from a budget rather than a name, the service-style ranges below get you to a shortlist faster than scrolling the grid.';

/**
 * How to read a listing. This is the page explaining its own data model, which
 * is also the thing a visitor cannot get from a search result snippet.
 */
export const READING_THE_LISTINGS: ComparisonPoint[] = [
  {
    question: 'The area line is coverage, not an address',
    detail:
      'A company is listed under the areas it names in its own coverage, so a caterer can appear under several. It means they say they serve it, not that they are five minutes away or that your date is open.',
  },
  {
    question: 'A price level is a band, not a quote',
    detail:
      `The dollar signs are a rough band for the company, and ${DIRECTORY_STATS.companies - DIRECTORY_STATS.withPriceLevel} of the listings carry none at all. Where a company publishes a real per-person figure, that figure is shown on the card and attributed to them.`,
  },
  {
    question: 'The dish list is what the caterer publishes',
    detail:
      'Dishes are lifted from the company’s own menu or site. A short list means they publish little, not that they cook little.',
  },
  {
    question: 'Categories are the work they advertise',
    detail:
      'Corporate, weddings, tacos, breakfast and film come from what each company lists about itself. They are the fastest way to cut the list down, and the least reliable if you need something unusual.',
  },
];

export const COMPANIES_FAQ: DirectoryFaq[] = [
  {
    question: 'How many catering companies are listed for Los Angeles here?',
    answer: `${DIRECTORY_STATS.companies} catering companies are listed in this directory, and that number includes the ${DIRECTORY_STATS.tacoProviders} taco cart and taco truck operators, which have their own page with guest minimums and starting prices. Every company carries the part of the county it covers, so a Westside caterer is distinguishable from a San Gabriel Valley one before you call either.`,
  },
  {
    question: 'How much does catering cost in Los Angeles?',
    answer: `By service style, the planning ranges this site publishes are ${range(band('taco-bar'))} for a taco bar or taco cart, ${range(band('drop-off'))} for drop-off trays and boxed lunches, ${range(band('buffet'))} for a buffet or chef stations, and ${range(band('plated'))} for plated full service. They are planning figures compiled from published sources, not quotes, and they exclude tax, service charge and gratuity.`,
  },
  {
    question: 'Do the caterers in this directory publish their prices?',
    answer: `${DIRECTORY_STATS.withPublishedPrice} of the ${DIRECTORY_STATS.companies} publish a per-person figure, running from ${DIRECTORY_STATS.publishedPriceRange}. The rest quote per event, which is normal in Los Angeles: the number depends on the date, the venue, the headcount and whether staff stay on site.`,
  },
  {
    question: 'Which companies here cater corporate events in Los Angeles?',
    answer: `${DIRECTORY_STATS.corporate} of the ${DIRECTORY_STATS.companies} carry corporate in their categories, from boxed-lunch and drop-off operations to full-service companies that run galas. The corporate catering guide covers what each format costs, how drop-off differs from full service, and the questions to ask before you book.`,
  },
  {
    question: 'How do I compare two Los Angeles caterers fairly?',
    answer:
      'Ask both the same five things: whether your address is inside their delivery radius, whether the quote includes staff and for how many hours, the minimum guest count and the deadline for changing it, who supplies tables, linen and plates, and what happens if the venue has no kitchen or does not allow propane. A quote that is silent on any of those is not comparable yet.',
  },
  {
    question: 'Does this page include taco carts and food trucks?',
    answer: `Yes. The ${DIRECTORY_STATS.tacoProviders} taco cart and taco truck operators are listed here like every other company, with their minimum guest counts, starting prices and dishes; the taco catering page compares them side by side. ${DIRECTORY_STATS.tacos} companies on this page list taco work in total.`,
  },
];
import { AREA_PAGES } from './areaPages';import type { ServiceStyle } from '../types';

/**
 * Build-time comparison rows for /companies, derived from the same company
 * records and area pages used elsewhere in this directory. Counts move when
 * the underlying listings move; no figure here is written by hand. A company
 * can cover more than one area and offer more than one service style, so
 * rows overlap and do not add up to the directory total.
 */
export interface AreaComparisonRow {
  name: string;
  path: string;
  companyCount: number;
  tacoProviderCount: number;
  totalListings: number;
  publishedPriceCount: number;
  categories: { label: string; count: number }[];
}

const hasPublishedPerPersonPrice = (company: (typeof ALL_COMPANIES)[number]): boolean =>
  company.price?.unit === 'per person' ||
  (company.startingPrice?.includes('per person') ?? false);

export const AREA_COMPARISON_ROWS: AreaComparisonRow[] = AREA_PAGES.map((area) => ({
  name: area.shortName,
  path: area.path,
  companyCount: area.companies.length,
  tacoProviderCount: area.tacoProviders.length,
  totalListings: area.total,
  publishedPriceCount: area.companies.filter(hasPublishedPerPersonPrice).length,
  categories: area.categories,
}));

export interface ServiceStyleComparisonRow {
  style: ServiceStyle;
  label: string;
  companyCount: number;
  publishedPriceCount: number;
  planningRange: string;
  costPath: string;
  reportPath: string;
}

const SERVICE_STYLE_LABELS: Record<ServiceStyle, string> = {
  'drop-off': 'Drop-off',
  'full-service': 'Full-service',
  buffet: 'Buffet',
  'boxed-lunch': 'Boxed lunch',
};

/**
 * Only the styles this site already publishes a planning band for get a
 * range. The drop-off band is the one the cost guidance already applies to
 * drop-off trays and boxed lunches; full-service work is quoted per event,
 * so it points at the cost pages instead of borrowing another style's band.
 */
const SERVICE_STYLE_BAND_IDS: Partial<Record<ServiceStyle, string>> = {
  'drop-off': 'drop-off',
  buffet: 'buffet',
  'boxed-lunch': 'drop-off',
};

export const SERVICE_STYLE_COMPARISON_ROWS: ServiceStyleComparisonRow[] = (
  Object.keys(SERVICE_STYLE_LABELS) as ServiceStyle[]
).map((style) => {
  const companies = ALL_COMPANIES.filter((company) =>
    company.serviceStyles?.includes(style),
  );
  const bandId = SERVICE_STYLE_BAND_IDS[style];
  return {
    style,
    label: SERVICE_STYLE_LABELS[style],
    companyCount: companies.length,
    publishedPriceCount: companies.filter(hasPublishedPerPersonPrice).length,
    planningRange: bandId
      ? range(band(bandId))
      : 'Quoted per event; no separate planning range published here',
    costPath: '/catering-costs',
    reportPath: '/catering-cost-report',
  };
});

/** Internal links from the comparison section to the cost guidance. */
export const COMPARISON_COST_LINKS = [
  { label: 'Los Angeles catering costs by service style', path: '/catering-costs' },
  { label: 'Los Angeles catering cost report', path: '/catering-cost-report' },
];
