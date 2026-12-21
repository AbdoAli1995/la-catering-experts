/**
 * Content for the area pages under /catering/.
 *
 * Which caterers appear on a page is decided by the directory data, never by a
 * hand-written list: a listing belongs to an area when its own `area` string
 * names that area (see `areaTokens` below). Add a company to
 * src/data/caterers.ts and it appears on the right area page; add an entry to
 * AREA_PAGE_DEFINITIONS and a new page exists.
 *
 * Nothing here invents a price, a review, a client or a venue booking. The only
 * figures a page can show are the ones a vendor publishes itself, carried on the
 * listing in src/data/caterers.ts.
 */
import { CATERING_COMPANIES, TACO_PROVIDERS } from './caterers';
import type { CateringCompany, TacoProvider } from '../types';

export interface AreaFaq {
  question: string;
  answer: string;
}

export interface AreaSection {
  heading: string;
  paragraphs: string[];
}

export interface AreaPageDefinition {
  /** Route view key; also the key in the SEO table in src/routes.ts. */
  id: string;
  path: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  intro: string;
  /** Matched case-insensitively against each listing's own `area` string. */
  areaTokens: string[];
  sections: AreaSection[];
  /** Answers may use {count}, {companies}, {carts}, {pricedClause}, {filmNames}. */
  faq: AreaFaq[];
}

export interface PerPersonFigure {
  name: string;
  amount: number;
  label: string;
}

export interface AreaCategoryCount {
  label: string;
  count: number;
}

export interface AreaPage extends AreaPageDefinition {
  companies: CateringCompany[];
  tacoProviders: TacoProvider[];
  /** Every listing on the page, in the shape the ItemList in the page's structured data needs. */
  listings: { name: string; url?: string }[];
  total: number;
  categories: AreaCategoryCount[];
  perPersonFigures: PerPersonFigure[];
  faqResolved: AreaFaq[];
}

const money = (amount: number): string =>
  Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;

const CATEGORY_RULES: { label: string; test: (company: CateringCompany) => boolean }[] = [
  { label: 'Corporate & office', test: (c) => c.categories.includes('corporate') },
  { label: 'Weddings', test: (c) => c.categories.includes('weddings') },
  { label: 'Film & TV production', test: (c) => c.categories.includes('film') },
  { label: 'Breakfast & brunch', test: (c) => c.categories.includes('breakfast') },
  { label: 'Plant-based', test: (c) => (c.tags ?? []).some((tag) => /vegan|plant/i.test(tag)) },
];

/** A listing belongs to an area when its own coverage string names it. */
const coversArea = (area: string, tokens: string[]): boolean => {
  const haystack = area.toLowerCase();
  return tokens.some((token) => haystack.includes(token));
};

const perPersonOf = (company: CateringCompany): PerPersonFigure | null => {
  if (!company.price || company.price.unit.toLowerCase() !== 'per person') return null;
  return {
    name: company.name,
    amount: company.price.amount,
    label: `${money(company.price.amount)} per person`,
  };
};

const perPersonOfProvider = (provider: TacoProvider): PerPersonFigure | null => {
  if (provider.price && provider.price.unit.toLowerCase() === 'per person') {
    return { name: provider.name, amount: provider.price.amount, label: `${money(provider.price.amount)} per person` };
  }
  const match = provider.startingPrice?.match(/\$?([\d.]+)\s*\/?\s*person/i);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return null;
  return { name: provider.name, amount, label: `from ${money(amount)} per person` };
};

const pricedClause = (priced: number, total: number): string => {
  if (total === 0) return 'No listing here publishes a per-person price';
  if (priced === 0) return `None of the ${total} listings here publishes a per-person price`;
  if (priced === 1) return `One of the ${total} listings here publishes a per-person price`;
  if (priced === total) return `All ${total} listings here publish a per-person price`;
  return `${priced} of the ${total} listings here publish a per-person price`;
};

const resolve = (definition: AreaPageDefinition): AreaPage => {
  const companies = CATERING_COMPANIES.filter((company) => coversArea(company.area, definition.areaTokens));
  const tacoProviders = TACO_PROVIDERS.filter((provider) => coversArea(provider.area, definition.areaTokens));

  const perPersonFigures = [
    ...companies.map(perPersonOf),
    ...tacoProviders.map(perPersonOfProvider),
  ].filter((figure): figure is PerPersonFigure => figure !== null);

  const categories: AreaCategoryCount[] = CATEGORY_RULES.map((rule) => ({
    label: rule.label,
    count: companies.filter(rule.test).length,
  })).filter((entry) => entry.count > 0);

  if (tacoProviders.length > 0) {
    categories.push({ label: 'Taco carts & trucks', count: tacoProviders.length });
  }

  const total = companies.length + tacoProviders.length;

  const filmNames = companies
    .filter((company) => company.categories.includes('film'))
    .map((company) => company.name);

  const tokens: Record<string, string> = {
    area: definition.name,
    shortName: definition.shortName,
    count: String(total),
    companies: String(companies.length),
    carts: String(tacoProviders.length),
    cartsClause:
      tacoProviders.length === 0
        ? `No taco cart or taco truck operator in the directory names ${definition.name}`
        : tacoProviders.length === 1
          ? `One taco cart operator names ${definition.name}`
          : `${tacoProviders.length} taco cart operators name ${definition.name}`,
    priced: String(perPersonFigures.length),
    pricedClause: pricedClause(perPersonFigures.length, total),
    filmNames:
      filmNames.length === 0
        ? 'No listing in this area carries film in its categories'
        : filmNames.length === 1
          ? filmNames[0]
          : `${filmNames.slice(0, -1).join(', ')} and ${filmNames[filmNames.length - 1]}`,
  };

  const fill = (text: string): string =>
    text.replace(/\{(\w+)\}/g, (match, key: string) => tokens[key] ?? match);

  return {
    ...definition,
    companies,
    tacoProviders,
    listings: [
      ...companies.map((company) => ({ name: company.name, url: company.url })),
      ...tacoProviders.map((provider) => ({ name: provider.name, url: provider.url })),
    ],
    total,
    categories,
    perPersonFigures,
    faqResolved: definition.faq.map((entry) => ({
      question: fill(entry.question),
      answer: fill(entry.answer),
    })),
  };
};

const AREA_PAGE_DEFINITIONS: AreaPageDefinition[] = [
  {
    id: 'catering-downtown-la',
    path: '/catering/downtown-los-angeles',
    name: 'Downtown Los Angeles',
    shortName: 'Downtown LA',
    title: 'Catering in Downtown Los Angeles (DTLA) | Los Angeles Catering Experts',
    description:
      'Which caterers in the Los Angeles directory name Downtown LA in their coverage: office lunch and taco cart operators, plus full-service companies for DTLA events.',
    intro:
      'Downtown is the part of Los Angeles where a catering job is decided by a loading dock and a thirty-minute lunch window more often than by the menu. The directory lists both kinds of caterer here: companies built around office and production drop-off, and taco operations that grill on site.',
    areaTokens: ['downtown la', 'dtla'],
    sections: [
      {
        heading: 'What the Downtown listings actually do',
        paragraphs: [
          'Two companies name 90015, the zip that covers South Park and Pico-Union, and both are taco operations that cook on site: KO Tacos and Ranchos Onsite Tacos. Both carry corporate in their categories, which in practice means a fixed lunch window and a headcount that was settled the day before.',
          'The other three companies name Downtown as one of several areas rather than as their home base: Border Grill for modern Mexican and plated menus, 17 Catering for buffets and boxed lunches, and KMR Gourmet for conferences and 24/7 production crew meals.',
          'Then there are the two taco cart operators that name Downtown: Tacos MexLA, which does on-site carts, staffed buffets and drop-off, and Tacos Tamix, a truck built around a rotisserie trompo. Both publish a starting per-person figure and a minimum guest count, which the cards below carry.',
        ],
      },
      {
        heading: 'The practical part: docks, elevators and propane',
        paragraphs: [
          'A tower on Bunker Hill and a converted warehouse in the Arts District are different deliveries. Ask which entrance the driver uses, whether the building wants a certificate of insurance on file, and how long the freight elevator is held. Downtown buildings tend to answer those three questions before they answer a menu question.',
          'Anything cooked on site has a second question: whether the venue allows propane. A live taco station works on plenty of Downtown patios and is refused on plenty of others, and the answer changes the menu before you have chosen one.',
        ],
      },
      {
        heading: 'What a listing does not tell you',
        paragraphs: [
          'A listing says a caterer covers Downtown. It does not say the caterer is free on your date, holds the permits your building wants, or will quote what you expect. The cards below link to each company’s own site; the quote and the availability come from them.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many caterers in the directory cover Downtown Los Angeles?',
        answer:
          '{count} listings name Downtown LA in their own coverage: {companies} directory companies and {carts} taco cart operators. The list is generated from each listing’s coverage line, so it stays current when a company is added or drops the area.',
      },
      {
        question: 'Can a taco cart cater a Downtown office lunch?',
        answer:
          'Both Downtown taco listings carry corporate work in their categories and both cook on site, so the constraint is the building rather than the food: confirm the loading dock, the propane rule and how long the cart can stay parked.',
      },
      {
        question: 'What does catering cost in Downtown LA?',
        answer:
          '{pricedClause}, and the figures are the vendors’ own. For planning ranges by service style, use the site’s cost pages, which are estimates rather than quotes.',
      },
    ],
  },
  {
    id: 'catering-santa-monica',
    path: '/catering/santa-monica',
    name: 'Santa Monica',
    shortName: 'Santa Monica',
    title: 'Catering in Santa Monica | Los Angeles Catering Experts',
    description:
      'Which caterers in the Los Angeles directory serve Santa Monica: full-service wedding and corporate caterers, a plant-based bakery and office drop-off, and what to ask first.',
    intro:
      'Santa Monica events are usually venue events. The food has to fit a beach lot, a pier-side room or a hotel that may or may not let an outside caterer into its kitchen, and the guest list is often half local and half from out of town.',
    areaTokens: ['santa monica'],
    sections: [
      {
        heading: 'What the Santa Monica listings actually do',
        paragraphs: [
          'Two of the listings are full-service companies built for weddings and corporate hospitality: Contemporary Catering, which runs custom organic menus and galas, and Made by Meg, which pairs wedding menus with bar service. Border Grill covers modern Mexican menus, taco bars and ceviche stations for both weddings and corporate work.',
          'The other three are narrower. 17 Catering does buffets, boxed lunches and grazing tables; Cali’s Teriyaki is built around workplace lunches, with individual bowls, buffet trays and drop-off; Chaumont Vegan is a plant-based patisserie, so its catering is pastry and bakery rather than a full dinner.',
        ],
      },
      {
        heading: 'The practical part: kitchens, approved lists and sand',
        paragraphs: [
          'Three things decide a Santa Monica quote before the menu does: whether the venue has a kitchen the caterer can use, whether the venue keeps an approved-vendor list, and how the food gets from a truck to the room. Beach and pier sites usually have no kitchen at all, so everything arrives in hot boxes and the caterer brings the equipment.',
          'Parking is the other line item people discover late. A beach lot in July and a residential street north of Montana are two different unloading problems, and a caterer who has worked the venue will tell you which one you have.',
        ],
      },
      {
        heading: 'Dietary requests',
        paragraphs: [
          'One listing here is entirely plant-based: Chaumont Vegan, whose catering is pastry and bakery. If you need a fully vegan menu, that is the listing in this area built for it. If you need one vegan plate among a hundred, ask the full-service caterers directly, because none of the listings here publishes a dietary policy.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many caterers in the directory cover Santa Monica?',
        answer:
          '{count} listings name Santa Monica in their own coverage, and all {count} are directory companies rather than taco cart operators. The list is generated from each listing’s coverage line.',
      },
      {
        question: 'Is there a taco cart caterer in Santa Monica in this directory?',
        answer:
          '{cartsClause}. The taco catering page lists every operator with the area each one covers, which is the fastest way to see who actually travels here.',
      },
      {
        question: 'What should I ask a Santa Monica caterer first?',
        answer:
          'Ask whether your venue has a kitchen they can use, whether the venue requires an approved caterer, where the truck unloads, and who supplies tables, linens and plates. At beach and pier venues the answers usually decide the format before the menu matters.',
      },
      {
        question: 'What does catering cost in Santa Monica?',
        answer:
          '{pricedClause}. That is a fact about what vendors publish, not a gap in the directory: many Los Angeles caterers quote only after they see the date and the venue. The site’s cost pages give planning ranges by service style instead.',
      },
    ],
  },
  {
    id: 'catering-burbank',
    path: '/catering/burbank',
    name: 'Burbank',
    shortName: 'Burbank',
    title: 'Catering in Burbank | Los Angeles Catering Experts',
    description:
      'Which caterers in the Los Angeles directory cover Burbank: studio and production crew caterers, wedding caterers and an on-site taco cart, plus what to ask before booking.',
    intro:
      'Burbank’s catering week splits in two. Most of it is crew meals and studio drop-off, where the food has to hold through a shooting day and arrive on a schedule someone else set. The rest is weddings and private events, which want a different caterer and a different budget.',
    areaTokens: ['burbank'],
    sections: [
      {
        heading: 'What the Burbank listings actually do',
        paragraphs: [
          'Four of the listings carry film and TV production in their categories. Love Catering works out of Burbank itself, with studio lot and on-location crew meals, craft service and corporate buffets. Marbled LA covers Burbank with boxed crew meals and drop-off buffets, and May Catering and 17 Catering name Burbank alongside their production and corporate work.',
          'The other two do not. Whoa Nelly Catering is a weddings-only listing that names Burbank in its coverage, and Taco Maco runs an on-site taco cart across Burbank, Glendale and the Valley, cooking on site rather than dropping trays.',
        ],
      },
      {
        heading: 'A studio day and a wedding day are different jobs',
        paragraphs: [
          'On a set, the caterer is one vendor among many and the meal break is the only thing that stops the day. Ask when the truck can arrive relative to the shooting schedule, how the food stays hot between the first and last crew through, and who takes the leftovers away. A caterer who has done studio work answers those without prompting.',
          'At a Burbank wedding or private party the constraints are venue ones: gardens and estate lawns with no kitchen, noise limits, and a guest count that firms up late. That is a full-service caterer’s job, not a drop-off one, and it is the reason the wedding listing on this page does not appear in the production group.',
        ],
      },
      {
        heading: 'What a listing does not tell you',
        paragraphs: [
          'A listing says a caterer covers Burbank. It does not say the caterer is free on your date, carries the permits your studio or venue wants, or will quote what you expect. The cards link to each company’s own site; availability and the quote come from them.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many caterers in the directory cover Burbank?',
        answer:
          '{count} listings name Burbank in their own coverage: {companies} directory companies and {carts} taco cart operator. The list is generated from each listing’s coverage line rather than kept by hand.',
      },
      {
        question: 'Which Burbank caterers list film and TV production work?',
        answer:
          '{filmNames}. That comes from the categories on each listing, which are drawn from what the company publishes about its own work.',
      },
      {
        question: 'Does a taco cart work for a Burbank event?',
        answer:
          'The taco listing that names Burbank cooks on site, so it suits a backyard or a lot where a cart can park. For a studio stage or a venue with a kitchen, the production caterers on this page are the safer first call.',
      },
      {
        question: 'What does catering cost in Burbank?',
        answer:
          '{pricedClause}. The rest quote per event. The site’s cost pages give planning ranges by service style, and they are estimates rather than quotes.',
      },
    ],
  },
  {
    id: 'catering-pasadena',
    path: '/catering/pasadena',
    name: 'Pasadena',
    shortName: 'Pasadena',
    title: 'Catering in Pasadena | Los Angeles Catering Experts',
    description:
      'Which caterers in the Los Angeles directory name Pasadena in their coverage: full-service wedding and corporate caterers, office lunch and drop-off options, a film caterer, and a live-grill taco cart.',
    intro:
      'Pasadena catering runs on two calendars. One is the garden and estate calendar: weddings and private parties in Old Pasadena courtyards and the residential streets below the Rose Bowl, where the caterer often brings the whole kitchen. The other is the institutional calendar of universities, museums and offices along Colorado Boulevard, where lunch has a fixed hour and the loading entrance matters more than the menu.',
    areaTokens: ['pasadena'],
    sections: [
      {
        heading: 'What the Pasadena listings actually do',
        paragraphs: [
          'The full-service end is well covered: Whoa Nelly Catering is a weddings-only listing built on seasonal California menus, Castle Catering and Cynthia Brooks Distinctive Catering are long-standing Pasadena wedding and corporate caterers, and Onil Chibás Events and Stems handle weddings, corporate events and brand work with staffing included. May Catering and MCP Catering are the listings here that also work film and TV production schedules.',
          'The weekday end is different in format: Bone Kettle runs buffet catering from its Pasadena restaurant, Okamoto Kitchen and Point Eat deliver drop-off packages for office lunches, Ferrazzani’s sells lunch boxes and sandwich packages, and Deda Restaurant publishes set Georgian packages. Tacos Zapata is the live-grill taco cart option, with setup and cleanup included and a published starting per-person figure on its card below.',
        ],
      },
      {
        heading: 'The practical part: gardens, permits and January',
        paragraphs: [
          'A Pasadena garden or historic-home event usually has no commercial kitchen, so ask what the caterer brings: ovens, refrigeration, water, and where the crew stages without crossing the guest area. Older homes also tend to have narrow driveways and street-parking rules, which decide whether a truck or a van shows up.',
          'January is its own problem. Around the Rose Parade and the game, streets near Colorado Boulevard and the Rose Bowl close or fill early, and a caterer delivering that week needs the route settled before the menu is. If your date sits in that window, say so in the first message.',
        ],
      },
      {
        heading: 'What a listing does not tell you',
        paragraphs: [
          'A listing says a caterer names Pasadena in its coverage. It does not say the caterer is free on your date, carries the insurance a venue or city facility asks for, or will quote what you expect. The cards below link to each company’s own site; availability and the quote come from them.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many caterers in the directory cover Pasadena?',
        answer:
          '{count} listings name Pasadena in their own coverage: {companies} directory companies and {carts} taco cart operator. The list is generated from each listing’s coverage line, so it changes when a company is added or drops the area.',
      },
      {
        question: 'Which Pasadena caterers list film and TV production work?',
        answer:
          '{filmNames}. That comes from the categories on each listing, drawn from what the company publishes about its own work.',
      },
      {
        question: 'Can a taco cart cater a Pasadena backyard or office party?',
        answer:
          'The taco listing that names Pasadena cooks on a live grill on site and includes setup and cleanup, so the constraints are space for the cart, access for loading, and whether the venue allows open-flame cooking.',
      },
      {
        question: 'What does catering cost in Pasadena?',
        answer:
          '{pricedClause}, and the figure is the vendor’s own starting price. The rest quote per event. The site’s cost pages give planning ranges by service style, and they are estimates rather than quotes.',
      },
    ],
  },
  {
    id: 'catering-culver-city',
    path: '/catering/culver-city',
    name: 'Culver City',
    shortName: 'Culver City',
    title: 'Catering in Culver City | Los Angeles Catering Experts',
    description:
      'Which caterers in the Los Angeles directory name Culver City in their coverage: wedding and corporate caterers, office lunch and boxed-lunch delivery, and full-service options serving the studios and Westside.',
    intro:
      'Culver City packs two catering markets into a few square miles. Around the studios and the Hayden Tract offices, the job is a weekday one: crew meals, office lunches and production schedules that do not move. Around downtown Culver City and the residential streets toward Palms and Mar Vista, it is weddings and private parties that want a plated menu and a bar.',
    areaTokens: ['culver city'],
    sections: [
      {
        heading: 'What the Culver City listings actually do',
        paragraphs: [
          'Bite Catering Couture is the chef-driven listing based near Culver City, with plated wedding dinners, executive corporate luncheons and interactive chef stations. LA Spice Catering covers corporate events, wedding menus and private parties, and Roberta’s Pizza adds drop-off catering and a mobile pizza oven with full service. May Catering is the listing here carrying film and TV production alongside weddings, corporate events and breakfast, which matters for studio orders that run to a call sheet.',
          'Most of the rest of the page is built for the weekday market: Clementine, Mendocino Farms, Tender Greens, Monroe Place and Everytable sell boxed lunches, sandwich trays and drop-off packages for offices, Cafe Vida offers fully staffed catering for groups of 20 to 100, and Dulan’s Soul Food Kitchen runs working-lunch drop-offs and full-service spreads. Versailles Cuban Food arranges catering by enquiry from its Venice Boulevard restaurant.',
        ],
      },
      {
        heading: 'The practical part: studio gates and office windows',
        paragraphs: [
          'A studio delivery is a security process before it is a food delivery: the driver needs to be on a list, the vehicle may be checked, and the drop point is rarely the building entrance. Ask the caterer who needs the driver’s name and arrival window, and how early they want it.',
          'Office orders in the Hayden Tract and around Washington Boulevard run the other way: the building is easy and the clock is not. A lunch that lands twenty minutes after the meeting starts is a failed order, so confirm the delivery window, where the food is set up, and who clears it away.',
        ],
      },
      {
        heading: 'What a listing does not tell you',
        paragraphs: [
          'A listing says a caterer names Culver City in its coverage. It does not say the caterer is free on your date, is cleared for your studio, or will quote what you expect. The cards below link to each company’s own site; availability and the quote come from them.',
        ],
      },
    ],
    faq: [
      {
        question: 'How many caterers in the directory cover Culver City?',
        answer:
          '{count} listings name Culver City in their own coverage, and all {count} are directory companies rather than taco cart operators. The list is generated from each listing’s coverage line.',
      },
      {
        question: 'Is there a taco cart caterer in Culver City in this directory?',
        answer:
          '{cartsClause}. The taco catering page lists every operator with the area each one covers, which is the fastest way to see who actually travels here.',
      },
      {
        question: 'Which Culver City caterers list film and TV production work?',
        answer:
          '{filmNames}. That comes from the categories on each listing, drawn from what the company publishes about its own work.',
      },
      {
        question: 'What does catering cost in Culver City?',
        answer:
          '{pricedClause}. That reflects what vendors publish, not a gap in the directory: Culver City caterers mostly quote after they see the date, the venue and the guest count. The site’s cost pages give planning ranges by service style instead.',
      },
    ],
  },
];

export const AREA_PAGES: AreaPage[] = AREA_PAGE_DEFINITIONS.map(resolve);

export const AREA_PAGE_BY_ID: Record<string, AreaPage> = Object.fromEntries(
  AREA_PAGES.map((page) => [page.id, page])
);

/** Short cross-links between area pages, used by the page and the footer. */
export const AREA_LINKS: { id: string; path: string; label: string }[] = AREA_PAGES.map((page) => ({
  id: page.id,
  path: page.path,
  label: page.name,
}));
