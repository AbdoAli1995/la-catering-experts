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
    id: 'cdtfa',
    name: 'California Department of Tax and Fee Administration, tax rates by city',
    url: 'https://www.cdtfa.ca.gov/taxes-and-fees/rates.aspx',
    note: 'The state publisher of the sales tax rate that applies at the delivery address.',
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
    low: 11,
    high: 25,
    includes:
      'Meats, tortillas, salsas, rice and beans, set up on site. Self-service sits at the bottom, on-site taqueros at the top.',
    sourceIds: ['tacomell', 'tacoman'],
    caveat:
      'The cheapest catering format in Los Angeles. Taco Man publishes $11 per guest for pickup, $13 for buffet delivery and $14 with cooks on site; Taco Mell\u2019s self-service bar works out to $11 per guest at 50 guests, full service to about $15.',
  },
  {
    id: 'drop-off',
    style: 'Drop-off trays and boxed lunches',
    low: 12,
    high: 48,
    includes:
      'Food delivered in trays or boxes, set down and labeled, with disposables. No staff stay on site.',
    sourceIds: ['zerocater', 'kanteen'],
    caveat:
      'Office lunch orders usually land at the bottom of this band; a labeled, set-up drop-off buffet with chafing dishes lands at the top.',
  },
  {
    id: 'buffet',
    style: 'Buffet and chef stations',
    low: 20,
    high: 80,
    includes:
      'Self-serve buffet or attended live stations, service equipment, chafing dishes and some staff on site.',
    sourceIds: ['zerocater', 'kanteen'],
  },
  {
    id: 'food-truck',
    style: 'Food truck',
    low: 22,
    high: 38,
    includes:
      'A truck parked at your venue serving a set menu for two to three hours, usually with a guest minimum.',
    sourceIds: ['bestfoodtrucks'],
    caveat:
      'Trucks are usually priced as a minimum spend rather than per head. Across 2,613 real bookings the middle 50% ran $1,500 to $2,800, with a median of $1,900.',
  },
  {
    id: 'plated',
    style: 'Plated, full service',
    low: 70,
    high: 210,
    openEnded: true,
    includes:
      'Courses served to seats by captains and servers, usually with china, glassware and linen, plus setup and clearing.',
    sourceIds: ['zerocater', 'kanteen'],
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
    detail: '$20 to $200 to move food anywhere in LA County: local drops run $20 to $60 and cross-zone runs add $30 to $60, with $50 to $200 typical once setup and distance are counted. Higher for venues outside the caterer\u2019s radius.',
    sourceId: 'zerocater',
  },
  {
    label: 'On-site staff',
    detail: '$40 to $60 per hour per server for service and cleanup, with a four-hour minimum being typical. One server per 20 to 25 guests on a buffet.',
    sourceId: 'zerocater',
  },
  {
    label: 'Service charge',
    detail: '18% to 22% of the food subtotal when staff are involved. Ask whether it is the same line as gratuity, because two quotes can look 20% apart and be the same price when only one includes both.',
    sourceId: 'zerocater',
  },
  {
    label: 'Sales tax',
    detail: 'Charged at the rate for the delivery address in Los Angeles County, and the rate differs between cities. The California Department of Tax and Fee Administration publishes the current rate for each city.',
    sourceId: 'cdtfa',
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

export interface WeddingCatererPrice {
  vendor: string;
  /** The price exactly as the caterer publishes it in src/data/caterers.ts. */
  published: string;
  /** The conditions attached to that price in the directory data. */
  condition: string;
  /**
   * Per-guest floor, when the published price is per guest. Set only so the
   * page can multiply it by a guest count; the label stays "starting at".
   */
  perGuestLow?: number;
  /** Top of the published per-guest tiers, when the caterer publishes tiers. */
  perGuestHigh?: number;
}

/**
 * Wedding catering prices, from the directory's own listings.
 *
 * 51 companies in src/data/caterers.ts list weddings among their categories
 * (re-reviewed 2026-12-22 against each company's own site). Only the nine
 * below publish any price at all, and none of the nine is
 * published as a wedding package price: each figure belongs to the menu or
 * package named in its condition. They are shown with those conditions
 * intact rather than relabelled as wedding quotes. The standalone
 * /wedding-catering page lists the caterers; this section keeps the cost
 * arithmetic and conditions in one place.
 */
export const WEDDING_CATERER_PRICES: WeddingCatererPrice[] = [
  {
    vendor: 'Touch of Paradise Catering',
    published: 'from $14.50 per person',
    condition: 'Breakfast and taco bar menus. That is what this price is published for, not a wedding reception package.',
    perGuestLow: 14.5,
  },
  {
    vendor: 'KMR Gourmet Catering',
    published: 'starting at $18.99 per person',
    condition: 'Packages. No wedding-specific price is published.',
    perGuestLow: 18.99,
  },
  {
    vendor: 'Point Eat',
    published: 'from $35 per person',
    condition: 'Packages at $35, $45 and $55 per person, minimum 20 people. Ready-to-serve delivered packages.',
    perGuestLow: 35,
    perGuestHigh: 55,
  },
  {
    vendor: 'Wild Love Vegan',
    published: 'from $130 per person',
    condition: '5-course vegan holiday dinner. No wedding-specific price is published.',
    perGuestLow: 130,
  },
  {
    vendor: 'Bone Kettle',
    published: '$3,500 minimum booking',
    condition: 'Minimum to open for a custom hour, with a 20% deposit. A flat minimum, not a per-guest price.',
  },
  {
    vendor: "Mama's Tacos",
    published: 'from $10.75 per person',
    condition: 'Taco cart menus at 70+ guests. Not published as a wedding package price.',
    perGuestLow: 10.75,
  },
  {
    vendor: 'World Famous Taco Man',
    published: 'from $11 per person',
    condition: 'Taco catering menus. Not published as a wedding package price.',
    perGuestLow: 11,
  },
  {
    vendor: 'Okamoto Kitchen',
    published: '$13 per person',
    condition: 'Corporate package, pick any three options. Not a wedding price.',
    perGuestLow: 13,
  },
  {
    vendor: 'CHEFIN',
    published: 'from $100 per person',
    condition: 'Delivered buffet, minimum 20 guests. Not published as a wedding package price.',
    perGuestLow: 100,
  },
];

/** Guest counts the wedding totals are worked out for. */
export const WEDDING_GUEST_COUNTS = [50, 100, 150];

export interface CostFaq {
  question: string;
  answer: string;
}

export const COST_FAQ: CostFaq[] = [
  {
    question: 'How much does catering cost per person in Los Angeles?',
    answer:
      'Between about $11 and $210 per guest, and the service style decides most of it. A taco bar runs $11 to $25 per guest, drop-off trays and boxed lunches $12 to $48, a buffet or chef stations $20 to $80, a food truck $22 to $38, and plated full service $70 to $210 or more. Those are the brackets Los Angeles caterers publish for 2026, not quotes.',
  },
  {
    question: 'How much does catering cost for 50 people?',
    answer:
      'Using the published per-guest brackets on this page, 50 guests comes to $550 to $1,250 for a taco bar ($11 to $25 a guest), $600 to $2,400 for drop-off ($12 to $48), $1,000 to $4,000 for a buffet or chef stations ($20 to $80), $1,100 to $1,900 for a food truck on a per-head basis ($22 to $38), and $3,500 to $10,500 or more for plated full service ($70 to $210+). All of those exclude sales tax, service charge, gratuity and rentals.',
  },
  {
    question: 'What is a catering service charge, and is it the same as gratuity?',
    answer:
      'A service charge is a percentage the caterer adds to the food and beverage subtotal, commonly 18% to 22% in Los Angeles when staff are involved. It is not automatically the same as gratuity: some caterers bundle both into one line and some add gratuity separately, which is why two quotes can look 20% apart and be the same price. On a $1,000 food subtotal the service charge alone is $180 to $220, before sales tax at the delivery address rate. Ask which lines the quote includes, in writing.',
  },
  {
    question: 'Is drop-off catering cheaper than full service?',
    answer:
      'Yes, usually by half or more. Drop-off is $12 to $48 per guest because nobody stays to serve or clear. Plated full service is $70 to $210+ because you are paying for servers, captains, china, linen and clearing on top of the food.',
  },
  {
    question: 'Why do two catering quotes for the same event differ so much?',
    answer:
      'Because the per-person number is rarely the whole price. Staffing runs $40 to $60 an hour per person, delivery $20 to $200, and a service charge of 18% to 22% plus gratuity commonly add 30% or more between them, on top of sales tax. Two quotes that look $30 apart per head are often the same price once those lines are counted on one side and not the other.',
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
  {
    question: 'How much does wedding catering cost per person in Los Angeles?',
    answer:
      'A wedding reception lands in the same published brackets as any other event of the same format: $20 to $80 per guest for a staffed buffet or chef stations, and $70 to $210 or more for plated full service. Of the 51 wedding caterers in this directory, only nine publish any price, and none of those nine figures is published as a wedding package price, so treat any single "average wedding price" with suspicion and budget from the format you actually want.',
  },
  {
    question: 'How much does wedding catering cost for 100 guests?',
    answer:
      'On the published per-guest brackets, 100 guests comes to $2,000 to $8,000 for a staffed buffet ($20 to $80 a guest) and $7,000 to $21,000 or more for plated full service ($70 to $210+). At 50 guests those totals halve, and at 150 they rise by half again. All of them exclude the service charge (commonly 18% to 22% when staff are involved), gratuity if it is a separate line, sales tax at the delivery address rate, rentals and bar.',
  },
  {
    question: 'Do Los Angeles wedding caterers publish their prices?',
    answer:
      'Mostly not. Nine of the 51 wedding caterers in this directory publish a figure: Mama\'s Tacos from $10.75 per person for taco cart menus at 70+ guests, World Famous Taco Man from $11 per person, Okamoto Kitchen $13 per person for a corporate package, Touch of Paradise Catering from $14.50 per person for breakfast and taco bar menus, KMR Gourmet Catering starting at $18.99 per person for packages, Point Eat packages at $35, $45 and $55 per person with a 20-person minimum, CHEFIN from $100 per person for a delivered buffet with a 20-guest minimum, Wild Love Vegan from $130 per person for a 5-course vegan holiday dinner, and Bone Kettle with a $3,500 minimum booking. None is a published wedding package price, which is why a written quote for your date and venue is the only number that counts.',
  },
];
