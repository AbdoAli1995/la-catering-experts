/**
 * Single source of truth for route paths and their SEO tags.
 *
 * Imported by the client app (src/App.tsx) and by the build-time prerender
 * entry (src/entry-server.tsx), so the HTML written to disk and the tags the
 * client applies after hydration can never drift apart.
 */
import { AREA_PAGES } from './data/areaPages';
import { DIRECTORY_STATS } from './data/companiesDirectory';
import { GUIDE_TACOS } from './data/guideTacosPerPerson';
import { COMPANY_PAGES } from './data/companyPages';
import { WEDDING_STATS } from './data/weddingCaterers';
import { REPORT_PATH, REPORT_STATS } from './data/cateringCostReport';

export const SITE = 'https://losangelescateringexperts.com';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
}

export const SEO: Record<string, RouteSeo> = {
  calculator: {
    path: '/',
    title: 'Los Angeles Catering Cost Calculator | Per-Guest Estimates',
    // "quote" was overpromising: the estimator is a planning estimate, and the
    // page itself says so. Both terms now appear, each where it belongs.
    description:
      'Get an instant catering estimate for your Los Angeles event, and see what a formal quote has to include. Weddings, corporate events and taco bars across LA.',
  },
  'taco-catering': {
    path: '/taco-catering',
    // Written for the two queries this page already earns impressions on:
    // convention and conference taco catering, plus the plain local term.
    title: 'Taco Catering in Los Angeles | Carts, Trucks & Taco Bars',
    description:
      'Taco catering for LA conventions, conferences, weddings and office events. Compare taco carts, trucks and taco bars across Los Angeles, Pasadena and the South Bay.',
  },
  companies: {
    path: '/companies',
    // Written for the query this page actually earns impressions on: people
    // searching for catering companies in Los Angeles, not for a "directory".
    // The count comes from the data so the description cannot go stale.
    title: 'Catering Companies in Los Angeles | Los Angeles Catering Experts',
    description: `The ${DIRECTORY_STATS.companies} catering companies in this Los Angeles directory, each with its area, dishes and published price, plus what catering costs in LA by service style.`,
  },
  'wedding-catering': {
    path: '/wedding-catering',
    title: `Wedding Catering in Los Angeles | ${WEDDING_STATS.caterers} Caterers & Costs`,
    description: `${WEDDING_STATS.caterers} wedding caterers in Los Angeles with coverage, service styles, dishes and published prices. Independent directory, not ranked or paid for.`,
  },
  'corporate-catering': {
    path: '/corporate-catering',
    title: 'Corporate Catering in Los Angeles | Los Angeles Catering Experts',
    description:
      'What corporate catering in Los Angeles costs, how drop-off differs from full service with staff, and the questions to ask before you book a caterer.',
  },
  'catering-costs': {
    path: '/catering-costs',
    title: 'Los Angeles Catering Costs: By Service Style and Headcount',
    description:
      'What catering costs in Los Angeles by service style, with totals for 20, 30, 50, 100 and 200 guests. Every bracket comes from a named source and is linked where it is used.',
  },
  'catering-cost-report': {
    path: REPORT_PATH,
    // Research intent, distinct from /catering-costs (planning brackets):
    // how many listed caterers publish a price at all, with every figure.
    title: `Only ${REPORT_STATS.publishers} of ${REPORT_STATS.companies} LA Caterers Publish a Price | Report`,
    description: `Checked report: ${REPORT_STATS.publishers} of ${REPORT_STATS.companies} listed Los Angeles caterers publish a price figure, ${REPORT_STATS.perPersonFigures} of them per person, each with its conditions. Methodology and citation wording included.`,
  },
  'catering-cost-los-angeles': {
    path: '/catering-cost/los-angeles',
    title: 'Catering Cost in Los Angeles | Per-Guest Prices by Event Type',
    description:
      'Catering in Los Angeles runs $13 to $200 per guest, and the service style decides most of it. Per-guest prices by event type, a worked example for 100 guests, and the six things that move the price.',
  },
  'guide-tacos-per-person': {
    path: GUIDE_TACOS.path,
    title: GUIDE_TACOS.title,
    description: GUIDE_TACOS.description,
  },
  'film-set-catering': {
    path: '/film-set-catering',
    title: 'Film Set Catering in Los Angeles | Los Angeles Catering Experts',
    description:
      'What film and TV set catering costs in Los Angeles: per-meal ranges from a 2026 crew guide, all-in estimates by crew size, and the LA caterers who list production work.',
  },
  about: {
    path: '/about',
    title: 'About Us | Los Angeles Catering Experts',
    description:
      'Learn how Los Angeles Catering Experts helps event hosts compare caterers and estimate catering costs across Los Angeles County.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | Los Angeles Catering Experts',
    description:
      'Contact Los Angeles Catering Experts with questions, feedback or listing requests across Greater Los Angeles.',
  },
  'list-your-business': {
    path: '/list-your-business',
    title: 'List Your Catering Business in Los Angeles | Los Angeles Catering Experts',
    description:
      'Get in front of people searching for caterers, taco carts, food trucks, and event chefs across Greater Los Angeles.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Los Angeles Catering Experts',
    description: 'Privacy policy and data handling practices for Los Angeles Catering Experts.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | Los Angeles Catering Experts',
    description: 'Terms and conditions for using Los Angeles Catering Experts.',
  },
  'do-not-sell': {
    path: '/do-not-sell',
    title: 'Do Not Sell or Share My Personal Information | Los Angeles Catering Experts',
    description: 'Opt-out of personal information sharing under CCPA/CPRA guidelines.',
  },
  ...Object.fromEntries(COMPANY_PAGES.map(({ view, path, title, description }) => [view, { path, title, description }])),
  // One entry per area page, built from the page definitions in
  // src/data/areaPages.ts so a new area cannot ship with a missing title or a
  // duplicated path.
  ...(Object.fromEntries(
    AREA_PAGES.map((page) => [
      page.id,
      { path: page.path, title: page.title, description: page.description },
    ])
  ) as Record<string, RouteSeo>),
};

export const ROUTE_ALIASES: Record<string, string> = {
  '': 'calculator',
  'taco-catering': 'taco-catering',
  'taco-catering-los-angeles.html': 'taco-catering',
  companies: 'companies',
  'wedding-catering': 'wedding-catering',
  'wedding-catering.html': 'wedding-catering',
  'wedding-caterers-los-angeles': 'wedding-catering',
  'wedding-catering-los-angeles': 'wedding-catering',
  'companies.html': 'companies',
  'corporate-catering': 'corporate-catering',
  'corporate-catering.html': 'corporate-catering',
  'corporate-catering-los-angeles': 'corporate-catering',
  corporate: 'corporate-catering',
  'catering-costs': 'catering-costs',
  'catering-costs.html': 'catering-costs',
  'catering-cost': 'catering-costs',
  'catering-cost-report': 'catering-cost-report',
  'catering-cost-report.html': 'catering-cost-report',
  'catering-cost/los-angeles': 'catering-cost-los-angeles',
  'catering-cost/los-angeles.html': 'catering-cost-los-angeles',
  'catering-cost-los-angeles': 'catering-cost-los-angeles',
  'catering-cost-los-angeles.html': 'catering-cost-los-angeles',
  'catering-prices': 'catering-costs',
  'film-set-catering': 'film-set-catering',
  'film-set-catering.html': 'film-set-catering',
  'film-catering': 'film-set-catering',
  'film-catering.html': 'film-set-catering',
  'film-production-catering': 'film-set-catering',
  'production-catering': 'film-set-catering',
  'crew-catering': 'film-set-catering',
  'how-much-does-catering-cost': 'catering-costs',
  'guides/how-many-tacos-per-person': 'guide-tacos-per-person',
  'guides/how-many-tacos-per-person.html': 'guide-tacos-per-person',
  'how-many-tacos-per-person': 'guide-tacos-per-person',
  'guide-tacos-per-person': 'guide-tacos-per-person',
  about: 'about',
  'about.html': 'about',
  contact: 'contact',
  'contact.html': 'contact',
  'list-your-business': 'list-your-business',
  'list-your-business.html': 'list-your-business',
  'add-business': 'list-your-business',
  'add-business.html': 'list-your-business',
  privacy: 'privacy',
  'privacy-policy': 'privacy',
  'privacy.html': 'privacy',
  terms: 'terms',
  'terms.html': 'terms',
  'do-not-sell': 'do-not-sell',
  'do-not-sell.html': 'do-not-sell',
  ...Object.fromEntries(COMPANY_PAGES.flatMap(({ path, view }) => [
    [path.slice(1), view], [`${path.slice(1)}.html`, view],
  ])),
  // Area pages: /catering/<area>, its .html variant, and the view key itself.
  ...(Object.fromEntries(
    AREA_PAGES.flatMap((page) => {
      const key = page.path.replace(/^\/+/, '');
      return [
        [key, page.id],
        [`${key}.html`, page.id],
        [page.id, page.id],
      ];
    })
  ) as Record<string, string>),
};

export const resolvePathname = (rawPathname: string): { view: string; cleanPath: string } => {
  const normalized = rawPathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const view = ROUTE_ALIASES[normalized] ?? 'calculator';
  const cleanPath = SEO[view]?.path ?? '/';
  return { view, cleanPath };
};

/**
 * Routes that get their own prerendered HTML file at build time.
 * '/' becomes dist/index.html, every other route becomes dist<path>.html.
 */
export const PRERENDER_ROUTES: RouteSeo[] = [
  SEO.calculator,
  SEO.companies,
  SEO['wedding-catering'],
  SEO['corporate-catering'],
  SEO['catering-costs'],
  SEO['catering-cost-report'],
  SEO['catering-cost-los-angeles'],
  SEO['taco-catering'],
  SEO['film-set-catering'],
  SEO['guide-tacos-per-person'],
  SEO['list-your-business'],
  SEO.about,
  SEO.contact,
  SEO.privacy,
  SEO.terms,
  SEO['do-not-sell'],
  ...AREA_PAGES.map((page) => SEO[page.id]),
  ...COMPANY_PAGES.map(({ view }) => SEO[view]),
];
