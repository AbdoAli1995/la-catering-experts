/**
 * Content for the /catering-cost/los-angeles page.
 *
 * Every figure here comes from one of two places, and each table on the page
 * says which one:
 *
 *  - a published bracket, from a source named in src/data/cateringCosts.ts and
 *    linked where the number is used, or
 *  - the site's own estimator, whose rates are the four event types in
 *    src/components/CostEstimator.tsx and whose add-on model is $250 per server
 *    with one server per 35 guests, $12 per guest for bar and $8 per guest for
 *    rentals.
 *
 * There are no blended averages, no testimonials and no claims about this site.
 * The worked example is arithmetic on the published brackets, and the page says
 * so next to it.
 */

export interface EventTypePrice {
  id: string;
  name: string;
  /** Per guest rate the site's own estimator uses for this event type. */
  estimatorRate: number;
  /** What that rate is meant to buy, in the estimator's terms. */
  estimatorCovers: string;
  /** Published per-guest brackets this event type usually lands in. */
  publishedBracket: string;
  /** Ids from COST_SOURCES, in src/data/cateringCosts.ts. */
  publishedSourceIds: string[];
  /** Anything the row needs to be read correctly. */
  caveat?: string;
}

export const EVENT_TYPE_PRICES: EventTypePrice[] = [
  {
    id: 'corporate',
    name: 'Corporate event, office lunch or client dinner',
    estimatorRate: 35,
    estimatorCovers: 'A buffet or drop-off spread with one server per 35 guests if you switch staffing on.',
    publishedBracket: '$15 to $40 per guest for drop-off trays and boxed lunches',
    publishedSourceIds: ['carthage', 'zerocater', 'kanteen'],
    caveat:
      'The $35 rate sits in the upper half of the drop-off bracket, which is where a labeled, set-up office lunch lands.',
  },
  {
    id: 'wedding',
    name: 'Wedding reception',
    estimatorRate: 65,
    estimatorCovers: 'A plated or staffed buffet dinner for a seated guest list.',
    publishedBracket: '$30 to $80 per guest for a staffed buffet, $70 to $200+ for plated full service',
    publishedSourceIds: ['carthage', 'zerocater', 'kanteen'],
    caveat:
      'The $65 rate is below the published plated bracket, which starts at $70. Read it as a buffet reception with some staff, not a plated dinner with captains.',
  },
  {
    id: 'private-party',
    name: 'Private party, birthday or anniversary',
    estimatorRate: 45,
    estimatorCovers: 'A buffet or live stations for a mixed guest list, with staffing if you want it.',
    publishedBracket: '$13 to $25 per guest for a taco bar, $30 to $80 for a buffet or chef stations',
    publishedSourceIds: ['tacomell', 'tacoman', 'carthage', 'zerocater'],
    caveat:
      'The span between those two brackets is the widest on this page, and it is the format, not the headcount, that decides which one you land in.',
  },
  {
    id: 'taco-bar',
    name: 'Taco bar or casual party',
    estimatorRate: 25,
    estimatorCovers: 'A taco cart or taco bar set up on site, self-serve or with taqueros.',
    publishedBracket: '$13 to $25 per guest',
    publishedSourceIds: ['tacomell', 'tacoman'],
    caveat:
      'The $25 rate is the top of the published bracket, which is full service with cooks on site rather than a self-serve bar.',
  },
];

export interface CostDriver {
  id: string;
  name: string;
  /** The number that makes this driver concrete. */
  figure: string;
  detail: string;
  /** Where the number comes from, in words. */
  source: string;
  /** Ids from COST_SOURCES when the figure is a published bracket. */
  sourceIds?: string[];
  /** True when the figure is the site's own estimator model. */
  fromEstimator?: boolean;
}

export const COST_DRIVERS: CostDriver[] = [
  {
    id: 'service-style',
    name: 'The service style you pick',
    figure: '$13 to $200+ per guest',
    detail:
      'A taco bar starts at $13 per guest and plated full service runs past $200. That is a wider spread than any other decision on this page, and it is decided before the menu is.',
    source: 'Carthage Kitchen, Taco Mell, Taco Man, Zerocater, Kanteen',
    sourceIds: ['carthage', 'tacomell', 'tacoman', 'zerocater', 'kanteen'],
  },
  {
    id: 'headcount',
    name: 'How many guests',
    figure: '$22 to $38, then $16 to $25',
    detail:
      'The same caterer publishes $22 to $38 per person at 10 to 20 guests and $16 to $25 at 100 to 250, because delivery, setup and staff get spread across more plates. Small events pay the most per head.',
    source: 'Kanteen',
    sourceIds: ['kanteen'],
  },
  {
    id: 'staff',
    name: 'Whether staff stay on site',
    figure: '$35 to $60 an hour',
    detail:
      'Per person, for service and cleanup, usually with a four hour minimum. Our estimator models it as one server per 35 guests at about $250 a server, so 100 guests adds roughly $750 if you switch staffing on.',
    source: 'Tastefully Yours, and the estimator on this site',
    sourceIds: ['tastefully'],
  },
  {
    id: 'service-charge',
    name: 'Service charge and gratuity',
    figure: '15% to 22%, plus 15% to 20%',
    detail:
      'Both are charged on the food and beverage subtotal when staff are involved. Together they can add more than 40% to the food line, and two quotes that look far apart are often the same price with only one of them carrying these lines.',
    source: 'Tastefully Yours',
    sourceIds: ['tastefully'],
  },
  {
    id: 'delivery',
    name: 'Delivery and distance',
    figure: '$50 to $200+',
    detail:
      'A delivery or fuel fee to move food anywhere in LA County, higher outside the caterer radius. Food trucks are usually free within 20 to 30 miles, then $1.50 to $3 a mile or a flat $100 to $300.',
    source: 'Tastefully Yours, SavorCity',
    sourceIds: ['tastefully', 'savorcity'],
  },
  {
    id: 'bar-rentals',
    name: 'Bar and rentals',
    figure: '$12 and $8 per guest',
    detail:
      'Our estimator adds bar service at about $12 per guest and rentals at about $8 per guest when you switch them on. For 100 guests that is $1,200 and $800 on top of the food, and neither is in a per-guest food bracket.',
    source: 'The estimator on this site',
    fromEstimator: true,
  },
];

export interface WorkedLine {
  label: string;
  basis: string;
  low: number;
  high: number;
  source: string;
  sourceIds?: string[];
  /** Anything the source list needs to be read correctly. */
  sourceNote?: string;
}

/** The example is 100 guests in a staffed buffet, the middle of the market. */
export const WORKED_GUESTS = 100;

export const WORKED_LINES: WorkedLine[] = [
  {
    label: 'Food, staffed buffet or chef stations',
    basis: '100 guests × $30 to $80 per guest',
    low: 3000,
    high: 8000,
    source: 'Carthage Kitchen, Zerocater, Kanteen',
    sourceIds: ['carthage', 'zerocater', 'kanteen'],
  },
  {
    label: 'Service charge',
    basis: '15% to 22% of the food line',
    low: 450,
    high: 1760,
    source: 'Tastefully Yours',
    sourceIds: ['tastefully'],
  },
  {
    label: 'Gratuity',
    basis: '15% to 20% of the food line',
    low: 450,
    high: 1600,
    source: 'Tastefully Yours',
    sourceIds: ['tastefully'],
  },
  {
    label: 'On-site staff',
    basis: '3 servers × a 4 hour minimum × $35 to $60 an hour',
    low: 420,
    high: 720,
    source: 'Tastefully Yours, at the estimator’s one-server-per-35-guests ratio',
    sourceIds: ['tastefully'],
    sourceNote: 'at the one-server-per-35-guests ratio the estimator uses',
  },
  {
    label: 'Delivery',
    basis: 'one drop inside the caterer radius',
    low: 50,
    high: 200,
    source: 'Tastefully Yours',
    sourceIds: ['tastefully'],
  },
];

/** Lines the worked example leaves out, with the estimator's own figures. */
export const WORKED_EXCLUDED = [
  'Bar service, about $12 per guest, which is $1,200 for 100 guests.',
  'Rentals such as plates, glassware and linen, about $8 per guest, which is $800 for 100 guests.',
  'Los Angeles County sales tax, charged at the rate for the delivery address, which differs between cities.',
];

export interface CostFaq {
  question: string;
  answer: string;
}

export const COST_LOS_ANGELES_FAQ: CostFaq[] = [
  {
    question: 'Is the estimate on this page a quote from a caterer?',
    answer:
      'No. The estimator multiplies a planning rate by your guest count and adds the extras you switch on, and the tables are arithmetic on brackets Los Angeles caterers publish. A quote is a written price from one caterer for your date, menu and venue, and only that number is binding.',
  },
  {
    question: 'How far off is a planning estimate from the real quote?',
    answer:
      'Usually the food line is close and the lines around it are not. Service charge of 15% to 22% and gratuity of 15% to 20% are charged on the food subtotal when staff are involved, delivery runs $50 to $200+, staff runs $35 to $60 an hour per person, and sales tax is on top. Those lines alone can put a written quote 30% to 40% above the per-guest bracket you started from.',
  },
  {
    question: 'Why do two caterers quote the same menu so differently?',
    answer:
      'Because one quote is staffed and the other is drop-off, or because one folds service charge and gratuity into a single line and the other lists them apart. Ask both for the same eight lines and the gap usually closes to the food itself.',
  },
  {
    question: 'What should I ask for so two quotes can be compared?',
    answer:
      'The per-guest price and what it covers, the number of staff and the hours they work, the service charge, the gratuity, delivery, rentals, the tax rate applied, and the overtime rate past the contracted window. Without those, the headline number tells you very little.',
  },
  {
    question: 'Why does the estimator use one rate per event type when the tables show ranges?',
    answer:
      'The estimator needs a single number to multiply, so it uses one planning rate per event type. The tables show the published brackets that rate sits inside, so you can see where your event lands within the range. Where the two disagree, the bracket from the named source is the more conservative number to budget with.',
  },
];
