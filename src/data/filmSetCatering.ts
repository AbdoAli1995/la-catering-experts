/**
 * Content for the /film-set-catering page.
 *
 * Every figure on the page comes from one of three places, and the page names
 * which one next to the number:
 *
 *  - a caterer publishing its own production prices (Carthage Kitchen, Oui Oui
 *    French Catering, Yummy Creations, Touch of Paradise), linked by name;
 *  - a published 2026 crew catering guide (Tools for Film), linked where the
 *    bracket is used;
 *  - the estimator on this site, whose rates are the four event types in
 *    src/components/CostEstimator.tsx.
 *
 * Nothing here is a blended average, a testimonial or a claim about this site.
 * Where a figure belongs to one caterer, the row says so instead of presenting
 * it as the market price.
 */

import { STYLE_BANDS } from './cateringCosts';

export interface FilmSource {
  id: string;
  name: string;
  url: string;
  /** What the source is and why its number is worth citing. */
  note: string;
}

export const FILM_SOURCES: FilmSource[] = [
  {
    id: 'carthage-film',
    name: 'Carthage Kitchen, film production catering, Los Angeles',
    url: 'https://carthagekitchen.com/services/film-production-catering',
    note: 'An LA caterer publishing all-in production estimates by crew count, from 15 guests, with an 8 day lead time.',
  },
  {
    id: 'toolsforfilm',
    name: 'Tools for Film, How to Estimate Crew Catering Costs (July 2026)',
    url: 'https://www.toolsforfilm.com/blog/crew-catering-cost-estimate',
    note: 'A 2026 production guide with per-head rates by meal and region, craft services, meal penalties and location surcharges.',
  },
  {
    id: 'ouioui',
    name: 'Oui Oui French Catering, production catering, West Hollywood',
    url: 'https://ouiouifrenchcateringla.com/production-catering/',
    note: 'Per-person, per-shoot-day production packages with a 20 crew minimum on live stations and 15 on drop-off.',
  },
  {
    id: 'yummy',
    name: 'Yummy Creations, craft services, Los Angeles',
    url: 'https://www.yummycreationsla.com/craft-services.html',
    note: 'Craft table and crafty catering prices per person, plus what drop-off and attendants add per day.',
  },
  {
    id: 'touchofparadise',
    name: 'Touch of Paradise Catering, film crew catering',
    url: 'https://touch-of-paradise.com/film-production-catering/',
    note: 'An LA County caterer publishing per-person film crew menus, from grab-and-go breakfast to hot buffet lunch.',
  },
];

const tacoBand = STYLE_BANDS.find((band) => band.id === 'taco-bar');
const tacoLow = tacoBand ? tacoBand.low : 13;
const tacoHigh = tacoBand ? tacoBand.high : 25;

export interface MealRate {
  meal: string;
  /** Per person, by region, exactly as the guide publishes them. */
  lowCost: string;
  midCost: string;
  /** The guide's high-cost column: Los Angeles and New York. */
  laNy: string;
  note?: string;
}

/** Tools for Film's 2026 per-head table, one row per meal. */
export const MEAL_RATES: MealRate[] = [
  { meal: 'Breakfast', lowCost: '$12', midCost: '$15', laNy: '$18' },
  { meal: 'Lunch', lowCost: '$14', midCost: '$18', laNy: '$22' },
  {
    meal: 'Dinner or second meal',
    lowCost: '$18',
    midCost: '$22',
    laNy: '$28',
    note: 'A 12 hour day needs two hot meals, so this is the row that turns a lunch budget into a day budget.',
  },
  {
    meal: 'Craft services, per day',
    lowCost: '$3',
    midCost: '$4',
    laNy: '$5',
    note: 'Budgeted on top of the meals, not inside them.',
  },
];

export interface CrewEstimate {
  crew: number;
  total: string;
  perGuest: string;
}

/** Carthage Kitchen's own published all-in estimate by crew count. */
export const CREW_ESTIMATES: CrewEstimate[] = [
  { crew: 25, total: '$575 to $1,350', perGuest: '$23 to $54' },
  { crew: 50, total: '$1,100 to $4,750', perGuest: '$22 to $95' },
  { crew: 100, total: '$2,200 to $8,200', perGuest: '$22 to $82' },
  { crew: 150, total: '$3,300 to $11,550', perGuest: '$22 to $77' },
];

export interface VendorPackageRow {
  what: string;
  price: string;
  terms: string;
}

export interface VendorGroup {
  vendor: string;
  sourceId: string;
  rows: VendorPackageRow[];
}

/** Production and craft prices the caterers publish themselves. */
export const VENDOR_GROUPS: VendorGroup[] = [
  {
    vendor: 'Carthage Kitchen',
    sourceId: 'carthage-film',
    rows: [
      {
        what: 'Production packages, all-in: food, staff, delivery and setup',
        price: 'from $25 a guest',
        terms: '15 guest minimum, 8 days minimum lead time, before California sales tax',
      },
    ],
  },
  {
    vendor: 'Oui Oui French Catering',
    sourceId: 'ouioui',
    rows: [
      {
        what: 'Half day: one hot meal plus the craft table, chefs cooking on set',
        price: '$28 a person',
        terms: '4 hour minimum, 20 crew minimum',
      },
      {
        what: 'Full day: breakfast, a hot meal cooked live, craft table all day',
        price: '$40 a person',
        terms: '8 hour minimum, 20 crew minimum',
      },
      {
        what: 'All-in: breakfast, lunch and dinner, chefs on set from before call to wrap',
        price: '$52 a person',
        terms: '12 hour minimum, 20 crew minimum',
      },
    ],
  },
  {
    vendor: 'Yummy Creations',
    sourceId: 'yummy',
    rows: [
      {
        what: 'Crafty catering, breakfast only, or breakfast, lunch and dinner',
        price: '$19 to $55 a person',
        terms: '20 person minimum',
      },
      {
        what: 'Refreshment table, three tiers',
        price: '$12.95 to $20.95 a person',
        terms: '20 person minimum',
      },
      {
        what: 'Service: drop-off and setup, against full service with attendants',
        price: '$100 a day, or $350',
        terms: 'Mileage may be charged on top',
      },
    ],
  },
  {
    vendor: 'Touch of Paradise Catering',
    sourceId: 'touchofparadise',
    rows: [
      {
        what: 'Film crew menus, grab-and-go breakfast to hot buffet lunch',
        price: '$14.50 to $19.50 a person',
        terms: 'Published on their film crew menu page',
      },
    ],
  },
];

export interface PriceFactor {
  id: string;
  name: string;
  /** The number that makes this factor concrete. */
  figure: string;
  detail: string;
  sourceIds: string[];
}

export const PRICE_FACTORS: PriceFactor[] = [
  {
    id: 'crew-size',
    name: 'How many people the call sheet puts on set',
    figure: '$25 a guest down to $22',
    detail:
      'Carthage Kitchen starts its production packages at $25 a guest and publishes $22 a guest at 50 crew and above, because staff, delivery and setup are shared across the room. On the same table the ceiling moves far more than the floor: $54 a guest at the top of a 25 crew order, $95 at the top of a 50 crew order, where the menu is the expensive part rather than the headcount.',
    sourceIds: ['carthage-film'],
  },
  {
    id: 'meal-count',
    name: 'How many meals the day needs',
    figure: '$18 to $28 per person for the second meal',
    detail:
      'An 8 to 10 hour day carries one hot meal, a 12 hour day carries two, and a day of 14 hours or more should budget three. Tools for Film puts lunch at $14 to $20 a head and a dinner or second meal at $18 to $28, so the second service is the line that grows fastest on a long day.',
    sourceIds: ['toolsforfilm'],
  },
  {
    id: 'service-style',
    name: 'Whether chefs stay on set or the food is dropped off',
    figure: '$100 a day against $350',
    detail:
      'Yummy Creations charges $100 a day to drop off and set up, and $350 for full service with attendants. Oui Oui French Catering packages the same difference per person: $28 for a half day with one hot service, $52 for a 12 hour day with chefs on set from before call time to wrap.',
    sourceIds: ['yummy', 'ouioui'],
  },
  {
    id: 'craft',
    name: 'The craft table, which is a separate line',
    figure: '$3 to $5 a head a day',
    detail:
      'Tools for Film budgets craft services at $3 to $5 per person per day on top of the meals. LA craft packages sit higher than that guide: Yummy Creations publishes $12.95 to $20.95 a person for a refreshment table, and $55 a person for crafty catering across breakfast, lunch and dinner.',
    sourceIds: ['toolsforfilm', 'yummy'],
  },
  {
    id: 'location',
    name: 'Where base camp actually is',
    figure: '$100 to $350 a day',
    detail:
      'Caterers add a distance surcharge beyond 30 to 45 miles from their base, typically $100 to $350 a day. A location that has no power, water or parking also changes what the caterer brings: heat, coolers and ice, tables, service ware and waste removal, planned around where base camp really is.',
    sourceIds: ['toolsforfilm', 'carthage-film'],
  },
];

/** Charges that sit outside the per-person price on a production quote. */
export const NOT_IN_QUOTE: string[] = [
  'California sales tax. Carthage Kitchen publishes its production prices before tax, with no service charge.',
  'A contingency. Tools for Film advises 15 to 20% on a standard urban or suburban shoot, and 25 to 35% on a remote location.',
  'Meal penalties. The same guide reports the SAG-AFTRA penalty at $25 per performer for the first half hour, $35 for the second and $50 for each half hour after that, with IATSE penalties of $7.50, $10 and $12.50.',
  'Rentals, add-on services and a bar, which Carthage Kitchen lists as the only additions to its all-in price.',
];

export interface CheckGroup {
  title: string;
  questions: string[];
}

export const CHOOSING_QUESTIONS: CheckGroup[] = [
  {
    title: 'Timing on the day',
    questions: [
      'What happens when the AD moves the break 30 minutes: does the food hold at temperature, and is a moved lunch a message or a change order?',
      'Can you cover a second meal at the six hour mark, and an overnight or split call?',
      'How early do you arrive before call time, and who meets you at the gate?',
    ],
  },
  {
    title: 'Crew, cast and dietary tracks',
    questions: [
      'Is the talent table served separately from the crew line?',
      'Are vegetarian, vegan, gluten-free and halal dishes labelled on the line, so nobody has to ask?',
      'Who counts the headcount, and is cast, background and day players included in it?',
    ],
  },
  {
    title: 'The location',
    questions: [
      'What does the site give you: power, water, parking, a flat spot for the truck?',
      'Do you bring heat, coolers, tables, service ware and waste removal when it does not?',
      'What is the load-in plan with transportation, and what access rules does the lot enforce?',
    ],
  },
  {
    title: 'Paper and money',
    questions: [
      'When is the final count due, and how is a crew that grows after that deadline billed?',
      'Is every shoot day itemised on the invoice, so a production accountant can code it to the show?',
      'Does a certificate of insurance come before delivery, and is net-30 available?',
    ],
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FILM_FAQ: FaqEntry[] = [
  {
    question: 'How much does film set catering cost in Los Angeles?',
    answer:
      'One LA caterer, Carthage Kitchen, publishes all-in production estimates of $22 to $95 a guest across a 25 to 150 crew order, and starts its packages at $25 a guest from 15 guests. Per meal, Tools for Film puts breakfast at $18, lunch at $22 and a dinner or second meal at $28 a head in Los Angeles and New York, with craft services at $5 a person a day. Those are ranges to budget against, not quotes for your shoot.',
  },
  {
    question: 'What is the difference between catering and craft services on a set?',
    answer:
      'Catering is the hot meals served at a break. Craft services is the table of snacks, fruit, coffee and drinks that stays open all day. Tools for Film budgets craft at $3 to $5 a person a day on top of the meals, and Carthage Kitchen covers the meals plus grazing and walking food for units that cannot sit down.',
  },
  {
    question: 'Do I need a second meal on a 12 hour day?',
    answer:
      'Tools for Film budgets one hot meal for an 8 to 10 hour day, two for a 12 hour day, and three for a day of 14 hours or more. The reason is the six hour rule in the meal provisions its guide cites: the first meal is due within six hours of call, and the next one six hours after that.',
  },
  {
    question: 'How far ahead should a production book a caterer?',
    answer:
      'Carthage Kitchen asks for 8 days minimum on standard crew service, and on a running production it asks for each shoot day to be confirmed 10 days ahead. Oui Oui French Catering carries a 20 crew minimum on its live station packages and a 15 crew minimum on drop-off boxes, so a small unit has fewer caterers to choose from.',
  },
  {
    question: 'Can a taco cart feed a film crew?',
    answer:
      `Yes, and it is the cheapest format in this market. Taco bar and taco cart catering runs $${tacoLow} to $${tacoHigh} a guest in Los Angeles, self-service at the bottom and cooks on site at the top, against $22 to $95 a guest for production packages. The taco catering guide covers carts, trucks and portions.`,
  },
  {
    question: 'What should I ask a production caterer before booking?',
    answer:
      'Six things decide whether the day runs: what happens when the meal break moves, whether a second meal and overnight service are covered, how crew and talent tables are handled, what the location gives the caterer in power, water and parking, when the final count is due and how extra heads are billed, and whether a certificate of insurance arrives before delivery. The checklist on this page turns those into questions.',
  },
];

/** Areas the directory's film and production caterers publish coverage for. */
export const FILM_AREAS: string[] = [
  'Burbank',
  'Glendale',
  'North Hollywood',
  'Culver City',
  'Santa Monica',
  'Downtown LA',
  'Inglewood & LAX',
  'Pasadena',
  'San Gabriel Valley',
  'Long Beach',
  'South Bay',
  'Greater LA County',
];
