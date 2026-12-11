/**
 * Content for the /catering-costs page.
 *
 * Every figure here comes from a named source, published by that source, and
 * is linked on the page. Nothing is a blended average or an estimate of ours.
 * The only vendor figures are the ones a listed caterer publishes itself.
 *
 * The guest-count table is arithmetic on the per-guest bands below, multiplied
 * by headcount. It is labelled that way on the page.
 */

export interface CostSource {
  id: string;
  name: string;
  url: string;
  /** What this source is and why its number is worth citing. */
  note: string;
}

export const COST_SOURCES: CostSource[] = [
  {
    id: 'carthage',
    name: 'Carthage Kitchen, Los Angeles',
    url: 'https://carthagekitchen.com/resources/how-much-does-catering-cost-in-los-angeles',
    note: 'An LA caterer publishing per-guest brackets by service style for 2026.',
  },
  {
    id: 'zerocater',
    name: 'Zerocater, Los Angeles office catering',
    url: 'https://zerocater.com/blog/office-catering-cost-los-angeles/',
    note: 'Corporate and office catering ranges for LA, by service format.',
  },
  {
    id: 'kanteen',
    name: 'Kanteen, corporate catering in Los Angeles',
    url: 'https://www.kanteensf.com/blogs/news/corporate-catering-cost-los-angeles',
    note: 'LA corporate pricing with per-person rates that fall as headcount rises.',
  },
  {
    id: 'tastefully',
    name: 'Tastefully Yours, Los Angeles',
    url: 'https://tastefullyyours.com/catering-prices-service-fees-estimates-los-angeles/',
    note: 'An LA caterer publishing the fees that sit on top of the per-person price.',
  },
  {
    id: 'tacomell',
    name: 'Taco Mell, Southern California',
    url: 'https://tacomell.net/blog/taco-catering-cost-los-angeles',
    note: 'Taco catering per guest, self-service against full service with on-site chefs.',
  },
  {
    id: 'tacoman',
    name: 'Taco Man, Los Angeles',
    url: 'https://www.tacoman.com/how-much',
    note: 'Published taco catering prices by service mode, with a package minimum.',
  },
  {
    id: 'bestfoodtrucks',
    name: 'Best Food Trucks (2,613 real bookings)',
    url: 'https://www.bestfoodtrucks.com/blog/how-much-does-it-cost-to-hire-a-food-truck-2026',
    note: 'Food truck booking data: median booking, middle 50% and per-person range.',
  },
  {
    id: 'savorcity',
    name: 'SavorCity food truck guide',
    url: 'https://savorcity.co/guide/food-truck-catering-cost',
    note: 'Food truck minimums, travel fees and a worked per-guest example.',
  },
  {
    id: 'cateringfinder',
    name: 'The Catering Finder',
    url: 'https://www.thecateringfinder.com/advice/catering-cost-for-30-50-people',
    note: 'Totals by guest count for drop-off, staffed buffet and plated service.',
  },
];

export interface StyleBand {
  id: string;
  style: string;
  /** Per guest, in dollars. */
  low: number;
  high: number;
  /** Set when the source publishes an open-ended ceiling ("$200+"). */
  openEnded?: boolean;
  includes: string;
  sourceIds: string[];
  /** Anything the row needs to be read correctly. */
  caveat?: string;
}

export const STYLE_BANDS: StyleBand[] = [
  {
    id: 'taco-bar',
    style: 'Taco bar or taco cart',
    low: 13,
    high: 25,
    includes:
      'Meats, tortillas, salsas, rice and beans, set up on site. Self-service sits at the bottom, on-site taqueros at the top.',
    sourceIds: ['tacomell', 'tacoman'],
    caveat:
      'The cheapest catering format in Los Angeles. Self-service taco bars start around $13 per guest, full service with cooks on site around $17 to $19.',
  },
  {
    id: 'drop-off',
    style: 'Drop-off trays and boxed lunches',
    low: 15,
    high: 40,
    includes:
      'Food delivered in trays or boxes, set down and labeled, with disposables. No staff stay on site.',
    sourceIds: ['carthage', 'zerocater', 'kanteen'],
    caveat:
      'Office lunch orders usually land at the bottom of this band; a labeled, set-up drop-off buffet with chafing dishes lands at the top.',
  },
  {
    id: 'buffet',
    style: 'Buffet and chef stations',
    low: 30,
    high: 80,
    includes:
      'Self-serve buffet or attended live stations, service equipment, chafing dishes and some staff on site.',
    sourceIds: ['carthage', 'zerocater', 'kanteen'],
  },
  {
    id: 'food-truck',
    style: 'Food truck',
    low: 15,
    high: 38,
    includes:
      'A truck parked at your venue serving a set menu for two to three hours, usually with a guest minimum.',
    sourceIds: ['savorcity', 'bestfoodtrucks'],
    caveat:
      'Trucks are usually priced as a minimum spend rather than per head. Across 2,613 real bookings the middle 50% ran $1,500 to $2,800, with a median of $1,900.',
  },
  {
    id: 'plated',
    style: 'Plated, full service',
    low: 70,
    high: 200,
    openEnded: true,
    includes:
      'Courses served to seats by captains and servers, usually with china, glassware and linen, plus setup and clearing.',
    sourceIds: ['carthage', 'zerocater', 'kanteen'],
    caveat:
      'The ceiling is open. Awards-season and studio events in LA regularly clear $200 per guest all-in.',
  },
];

/** Guest counts the page shows totals for. */
export const GUEST_COUNTS = [20, 30, 50, 100, 200];

/**
 * Published headcount tables, quoted as their authors published them. These are
 * here so a reader can see the bands above against someone else's maths.
 */
export interface PublishedTable {
  sourceId: string;
  caption: string;
  head: string[];
  rows: string[][];
}

export const PUBLISHED_TABLES: PublishedTable[] = [
  {
    sourceId: 'kanteen',
    caption:
      'Kanteen, corporate catering in Los Angeles: per-person rates fall as the headcount rises.',
    head: ['Guests', 'Per person', 'Typical total'],
    rows: [
      ['10 to 20', '$22 to $38', '$220 to $760'],
      ['25 to 50', '$20 to $32', '$500 to $1,600'],
      ['50 to 100', '$18 to $28', '$900 to $2,800'],
      ['100 to 250', '$16 to $25', '$1,600 to $6,250'],
      ['250+', '$14 to $22', '$3,500+'],
    ],
  },
  {
    sourceId: 'cateringfinder',
    caption: 'The Catering Finder: totals by guest count, before tax, service charge and rentals.',
    head: ['Guests', 'Drop-off', 'Staffed buffet', 'Plated'],
    rows: [
      ['30', '$450 to $900', '$1,350 to $2,250', '$1,650 to $2,550'],
      ['50', '$750 to $1,500', '$2,250 to $3,750', '$2,750 to $4,250'],
      ['75', '$1,125 to $2,250', '$3,375 to $5,625', '$4,125 to $6,375'],
      ['100', '$1,500 to $3,000', '$4,500 to $7,500', '$5,500 to $8,500'],
    ],
  },
];

/** Fees that sit on top of the per-guest price, from a Los Angeles caterer. */
export const EXTRA_CHARGES: { label: string; detail: string; sourceId: string }[] = [
  {
    label: 'Delivery or fuel fee',
    detail: '$50 to $200+ to move food anywhere in LA County, higher for venues outside the caterer\u2019s radius.',
    sourceId: 'tastefully',
  },
  {
    label: 'On-site staff',
    detail: '$35 to $60 per hour per person for service and cleanup, often with a four-hour minimum.',
    sourceId: 'tastefully',
  },
  {
    label: 'Service charge',
    detail: 'Typically 15% to 22% of the food and beverage subtotal when staff are involved. Ask whether it is the same line as gratuity.',
    sourceId: 'tastefully',
  },
  {
    label: 'Gratuity',
    detail: 'Commonly 15% to 20%, and sometimes left to your discretion. Two quotes can look 20% apart and be the same price because only one includes it.',
    sourceId: 'tastefully',
  },
  {
    label: 'Sales tax',
    detail: 'Charged at the rate for the delivery address in Los Angeles County. Rates differ between cities.',
    sourceId: 'tastefully',
  },
  {
    label: 'Truck travel, power and permits',
    detail: 'Truck travel is often free within 20 to 30 miles, then $1.50 to $3 a mile or a flat $100 to $300. Generators run $100 to $250 without a 50-amp hookup, park permits $50 to $300, and extra time $150 to $400 an hour.',
    sourceId: 'savorcity',
  },
  {
    label: 'Package minimums',
    detail: 'Taco catering often carries a package minimum, for example $350 at a 10-guest floor, and trucks are usually booked as a minimum spend.',
    sourceId: 'tacoman',
  },
];

export interface VendorPriceRow {
  vendor: string;
  published: string;
  note: string;
}

/**
 * The only quotes on the page: figures a listed caterer publishes itself.
 * These come from src/data/caterers.ts, where each carries its own unit.
 */
export const VENDOR_PRICES: VendorPriceRow[] = [
  { vendor: 'KMR Gourmet Catering', published: 'starting at $18.99 per person', note: 'Packages, corporate and film crew meals' },
  { vendor: 'Mama\u2019s Tacos', published: 'from $10.75 per person', note: 'Taco cart menus at 70+ guests; $13.75 at 35 to 50' },
  { vendor: 'World Famous Taco Man', published: 'from $11 per person', note: 'Published range runs to $16 per person' },
  { vendor: 'Tacos Tamix', published: 'from $2.50 per taco', note: 'Per-item menu, not a per-guest package' },
  { vendor: 'CHEFIN', published: 'from $100 per person', note: 'Delivered buffet, 20 guest minimum' },
  { vendor: 'Wild Love Vegan', published: 'from $130 per person', note: '5-course vegan holiday dinner' },
];

export interface CostFaq {
  question: string;
  answer: string;
}

export const COST_FAQ: CostFaq[] = [
  {
    question: 'How much does catering cost per person in Los Angeles?',
    answer:
      'Between about $13 and $200 per guest, and the service style decides most of it. A taco bar runs $13 to $25 per guest, drop-off trays and boxed lunches $15 to $40, a buffet or chef stations $30 to $80, a food truck $15 to $38, and plated full service $70 to $200 or more. Those are the brackets Los Angeles caterers publish for 2026, not quotes.',
  },
  {
    question: 'How much does catering cost for 50 people?',
    answer:
      'Using the published per-guest brackets, 50 guests comes to roughly $650 to $1,250 for a taco bar, $750 to $2,000 for drop-off, $1,500 to $4,000 for a buffet or chef stations, $750 to $1,900 for a food truck on a per-head basis, and $3,500 to $10,000 for plated full service. All of those exclude sales tax, service charge, gratuity and rentals.',
  },
  {
    question: 'Is drop-off catering cheaper than full service?',
    answer:
      'Yes, usually by half or more. Drop-off is $15 to $40 per guest because nobody stays to serve or clear. Plated full service is $70 to $200+ because you are paying for servers, captains, china, linen and clearing on top of the food.',
  },
  {
    question: 'Why do two catering quotes for the same event differ so much?',
    answer:
      'Because the per-person number is rarely the whole price. Staffing runs $35 to $60 an hour per person, delivery $50 to $200, and service charge plus gratuity commonly add 30% or more between them, on top of sales tax. Two quotes that look $30 apart per head are often the same price once those lines are counted on one side and not the other.',
  },
  {
    question: 'Does the price per person go down for bigger events?',
    answer:
      'Yes. Kanteen publishes $22 to $38 per person at 10 to 20 guests falling to $16 to $25 at 100 to 250, because staff and delivery are spread across more plates. Treat the 100 and 200 guest columns on this page as the top of each range for that reason.',
  },
  {
    question: 'What is not included in a per-person catering price?',
    answer:
      'Sales tax, service charge, gratuity, staff, rentals such as plates and linen, delivery or fuel fees, bar service, and overtime past the contracted window. Ask for every one of those lines in writing before comparing two quotes.',
  },
];
