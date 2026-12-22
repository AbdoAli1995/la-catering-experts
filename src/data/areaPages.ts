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
  /** Internal links rendered under the paragraphs; clean paths, no .html. */
  links?: { label: string; path: string }[];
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
      'The 6 caterers in the Los Angeles directory that name Santa Monica: three full-service wedding and corporate caterers, office drop-off and boxed lunches, and a plant-based patisserie. No taco cart and no published per-person price.',
    intro:
      'Six directory companies name Santa Monica in their own coverage, and they split cleanly by job. Three are full-service caterers built for weddings and corporate hospitality, two are weekday formats — drop-off bowls, buffets and boxed lunches — and one is a plant-based patisserie. Every one of the six carries corporate work in its categories; four also carry weddings.',
    areaTokens: ['santa monica'],
    sections: [
      {
        heading: 'The three full-service listings, and what each one cooks',
        paragraphs: [
          'Contemporary Catering covers Beverly Hills, Santa Monica and the Westside with full-service custom organic wedding menus, nonprofit galas and corporate hospitality; its listing carries a farm-to-table tag and the highest price level on this page, but publishes no signature dishes and no per-person figure, so the menu conversation starts with them directly.',
          'Border Grill Catering, from chefs Mary Sue Milliken and Susan Feniger, is the modern Mexican option: green corn tamales, cochinita pibil as a taco-bar protein, Peruvian ceviche tostaditas, plantain empanadas, quinoa fritters, Pollo Ciudad, a family-style Paella a la Valenciana and dulce de leche churro tots. It names Downtown LA alongside Santa Monica and carries both corporate and weddings.',
          'Made by Meg Catering pairs wedding and corporate menus with bar service and event coordination. Its named best sellers are spicy tuna on crispy rice, ahi tuna poke tacos with guacamole and eel sauce, and a mini LA dog, and it confirms it makes custom wedding cakes. Its coverage runs from the South Bay and Beverly Hills through Santa Monica to Long Beach.',
        ],
        links: [
          { label: 'Wedding caterers in the directory', path: '/wedding-catering' },
          { label: 'Full-service caterers in the directory', path: '/companies?style=full-service' },
        ],
      },
      {
        heading: 'The weekday listings: drop-off, buffets and boxed lunches',
        paragraphs: [
          'Cali’s Teriyaki is the only listing here whose coverage leads with Santa Monica itself, and it is corporate-only: a build-your-own teriyaki bowl it calls its signature offering, individual bowls in a boxed-lunch format, a buffet-style teriyaki spread, salad catering and sandwich trays, across drop-off, buffet and boxed-lunch service styles.',
          '17 Catering names Glendale, Downtown LA, Santa Monica and Burbank, and is the broadest listing on the page: corporate, film, weddings and breakfast in its categories, buffet and boxed-lunch styles, with continental breakfast and coffee stations, hot buffet-style lunches and boxed lunches named on its corporate page. It is also the only Santa Monica listing here that carries film and TV production work.',
        ],
        links: [
          { label: 'Corporate caterers in the directory', path: '/companies?category=corporate' },
          { label: 'Drop-off catering in the directory', path: '/companies?style=drop-off' },
          { label: 'Boxed-lunch catering in the directory', path: '/companies?style=boxed-lunch' },
          { label: 'Corporate catering in Los Angeles', path: '/corporate-catering' },
        ],
      },
      {
        heading: 'Plant-based and breakfast: the narrow listing that fills both',
        paragraphs: [
          'Chaumont Vegan is a plant-based patisserie with locations in Beverly Hills and Santa Monica, listed for corporate and breakfast work. Its catering is pastry rather than a full dinner: vegan croissants, a vegan pain suisse baked the morning of the order, a vegan ham and cheese croissant and a vegan pepper jack pepperoni pocket, each sold by six pieces. If the whole order needs to be plant-based, this is the listing on the page built for it.',
          'For a mixed menu, the other listings publish individual meat-free items rather than a dietary policy: Border Grill lists plantain empanadas as a vegetarian passed appetizer and quinoa fritters with aji amarillo aioli, and Cali’s Teriyaki publishes salad catering alongside its bowls. Anything beyond those named items is a question for the caterer, not something this directory can confirm.',
        ],
        links: [
          { label: 'Breakfast and brunch caterers in the directory', path: '/companies?category=breakfast' },
        ],
      },
      {
        heading: 'What to settle before you ask for a quote',
        paragraphs: [
          'None of the six listings publishes a per-person price, so every quote here starts with your date, headcount and format. The questions that change the number are the same for each company: whether staff stay for the event or the food is dropped off, what equipment, tables and serving pieces are included, and what the quote leaves out. A full-service wedding menu with bar service and a drop-off bowl order for an office are priced on different things, which is why the service style matters more than the cuisine at the first step.',
          'Two of these companies also name other area pages in this directory: Border Grill and 17 Catering both name Downtown LA, and 17 Catering names Burbank as well. If your event sits between Santa Monica and Culver City, the Culver City page lists a different, mostly weekday set of companies.',
        ],
        links: [
          { label: 'Catering in Culver City', path: '/catering/culver-city' },
          { label: 'Catering in Downtown Los Angeles', path: '/catering/downtown-los-angeles' },
          { label: 'Taco carts and trucks in Los Angeles', path: '/taco-catering' },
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
        question: 'Which Santa Monica listings are full-service, and which are drop-off?',
        answer:
          'Contemporary Catering, Border Grill Catering and Made by Meg Catering list full-service as their service style. Cali’s Teriyaki lists drop-off, buffet and boxed-lunch styles, and 17 Catering lists buffet and boxed lunch. Chaumont Vegan publishes no service style; its catering is plant-based pastry sold by six pieces.',
      },
      {
        question: 'Is there a plant-based caterer that covers Santa Monica?',
        answer:
          'Chaumont Vegan is the plant-based listing here, covering corporate and breakfast orders with vegan croissants, pain suisse and savory pockets. It is a patisserie, so it covers pastry and bakery rather than a full plant-based dinner.',
      },
      {
        question: 'What does catering cost in Santa Monica?',
        answer:
          '{pricedClause}. That is a fact about what vendors publish, not a gap in the directory: these six quote after they see the date, headcount and format. The site’s cost pages give planning ranges by service style instead.',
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
      'The 6 listings in the Los Angeles directory that name Burbank: four companies carrying film and TV production work, a weddings-only full-service caterer, and an on-site taco cart publishing from $23 per person.',
    intro:
      'Burbank is the most production-heavy page in this directory. Of the five companies that name Burbank, four carry film and TV production in their categories and four carry corporate work; the fifth is a weddings-only full-service caterer. The sixth listing is an on-site taco cart, and it is the only one here that publishes a per-person price.',
    areaTokens: ['burbank'],
    sections: [
      {
        heading: 'The production four, and how their formats differ',
        paragraphs: [
          'Love Catering is the listing based in Burbank itself, covering Burbank and the San Fernando Valley with studio lot and on-location crew meals, craft service and farm-to-table corporate buffets; buffet is its listed service style. Its named menu runs from Angus beef smash burgers, crispy chicken sandos with bangbang sauce and breakfast burritos with house-made salsa verde to beef short rib bourguignon, hamachi crudo and house-cured salmon gravlax on a taro root chip.',
          'Marbled LA, covering Glendale, Burbank and North Hollywood, is the drop-off end of the same market: drop-off and buffet styles, individually boxed studio crew meals and executive lunch spreads. Its published game-day catering menu lists buffalo chicken wings, chicken tenders, BBQ chicken, a taco station, sliders and a cheese board. It is the only Burbank company here that lists drop-off as a service style.',
          'May Catering and 17 Catering both name Burbank among several areas and both carry the widest category sets on the page — weddings, corporate, film and breakfast. May Catering publishes wedding and brunch items such as herb-crusted beef tenderloin, chicken breast with thyme and pomegranate beurre blanc, a charred cauliflower steak as a vegan main, an avocado toast bar and a buttermilk pancake board, with craft services for sets. 17 Catering lists buffet and boxed-lunch styles, with continental breakfast and coffee stations, hot buffet-style lunches and boxed lunches named on its corporate page.',
        ],
        links: [
          { label: 'Film and TV production caterers in the directory', path: '/companies?category=film' },
          { label: 'Film set catering in Los Angeles', path: '/film-set-catering' },
          { label: 'Drop-off catering in the directory', path: '/companies?style=drop-off' },
          { label: 'Boxed-lunch catering in the directory', path: '/companies?style=boxed-lunch' },
        ],
      },
      {
        heading: 'Weddings and private events: a thinner bench',
        paragraphs: [
          'Whoa Nelly Catering is the only weddings-only listing that names Burbank, and the only Burbank company here whose service style is full-service. It covers Burbank, Pasadena and the San Gabriel Valley with seasonal California menus built on farmers market produce for garden weddings, estate celebrations and full-service dinner receptions. Its listing publishes no signature dishes and no price, so both start as a conversation.',
          'May Catering and 17 Catering also carry weddings in their categories alongside their production and corporate work, which makes three of the five companies wedding-capable on paper — but only Whoa Nelly is wedding-only, and only Whoa Nelly lists full-service. If your event needs staffed full service rather than a buffet or boxed format, that distinction is the shortlist.',
        ],
        links: [
          { label: 'Wedding caterers in the directory', path: '/wedding-catering' },
          { label: 'Full-service caterers in the directory', path: '/companies?style=full-service' },
        ],
      },
      {
        heading: 'The taco cart, and the one published price on the page',
        paragraphs: [
          'Taco Maco Catering runs an on-site grilled taco cart across the San Fernando Valley, Burbank and Glendale, built around freshly pressed heirloom corn tortillas and house salsas. It publishes a starting figure of $23 per person with a minimum of 30 guests — the only per-person price any Burbank listing here publishes, and a starting figure rather than a quote for your date.',
          'That makes the price picture on this page lopsided by design: the cart tells you its floor up front, while the five companies quote per event. Comparing a starting cart figure with a full-service wedding quote is comparing different jobs; the site’s cost pages separate planning ranges by service style for exactly that reason.',
        ],
        links: [
          { label: 'Taco carts and trucks in Los Angeles', path: '/taco-catering' },
          { label: 'Corporate catering in Los Angeles', path: '/corporate-catering' },
        ],
      },
      {
        heading: 'Breakfast, and the neighboring pages these companies also name',
        paragraphs: [
          'Three of the five companies carry breakfast: Love Catering with breakfast burritos and craft service, May Catering with an avocado toast bar, pancake board and breakfast burritos, and 17 Catering with continental breakfast and coffee stations. For an early call or a morning office order, those three are the listings whose own categories and menus back the claim.',
          'The same companies anchor the neighboring area pages: Whoa Nelly Catering and May Catering both name Pasadena, May Catering also names Culver City, and 17 Catering names Santa Monica and Downtown LA. If your venue or set sits across one of those lines, the neighboring page shows which other companies name that side of it.',
        ],
        links: [
          { label: 'Breakfast and brunch caterers in the directory', path: '/companies?category=breakfast' },
          { label: 'Catering in Pasadena', path: '/catering/pasadena' },
          { label: 'Catering in Santa Monica', path: '/catering/santa-monica' },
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
        question: 'Which Burbank listing is full-service, and which are drop-off or boxed?',
        answer:
          'Whoa Nelly Catering is the only Burbank company here listing full-service, and it is weddings-only. Marbled LA lists drop-off and buffet styles, 17 Catering lists buffet and boxed lunch, and Love Catering lists buffet. May Catering publishes no service style on its listing.',
      },
      {
        question: 'Does a taco cart work for a Burbank event?',
        answer:
          'Taco Maco Catering cooks on site across Burbank, Glendale and the Valley, with freshly pressed heirloom corn tortillas, a published starting figure of $23 per person and a minimum of 30 guests. Whether a cart fits your event depends on space and access at your venue, which is a question for the operator.',
      },
      {
        question: 'What does catering cost in Burbank?',
        answer:
          '{pricedClause}: Taco Maco Catering, from $23 per person at a 30-guest minimum. The five companies quote per event. The site’s cost pages give planning ranges by service style, and they are estimates rather than quotes.',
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
