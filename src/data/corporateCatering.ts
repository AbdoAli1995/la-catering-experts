/**
 * Content for the /corporate-catering page.
 *
 * Every dollar figure in this file is either (a) a planning figure this site
 * already publishes in its own estimator (see src/components/CostEstimator.tsx
 * and the About page) or (b) a range labelled on the page as a market range
 * rather than a quote. No client names, testimonials, event counts, awards or
 * years in business appear here, because none of that has been verified.
 */

export interface CorporateJob {
  id: string;
  name: string;
  headcount: string;
  timing: string;
  serviceModel: string;
  whatChanges: string;
}

export const CORPORATE_JOBS: CorporateJob[] = [
  {
    id: 'office-lunches',
    name: 'Recurring office lunches',
    headcount: '10 to 150',
    timing: 'One fixed midday window, usually 11:30 to 13:00',
    serviceModel: 'Drop-off. Individually boxed meals or family-style trays with labels.',
    whatChanges:
      'The menu repeats week after week, so variety and dietary labeling matter more than presentation. Invoicing is usually monthly against a purchase order, and the same driver should be arriving at the same loading dock.',
  },
  {
    id: 'client-meetings',
    name: 'Client meetings and executive dining',
    headcount: '4 to 30',
    timing: 'Breakfast or lunch, plated on a schedule you set',
    serviceModel: 'Delivered and set, or full service with a server who stays.',
    whatChanges:
      'Fewer people at a much higher price per head. Presentation, timing and discretion carry the event, and someone usually needs to plate courses rather than open lids. A room that smells like catering when the client walks in is a failure.',
  },
  {
    id: 'all-hands',
    name: 'All-hands, town halls and company milestones',
    headcount: '80 to 500+',
    timing: 'Setup finished 60 to 90 minutes before the room fills',
    serviceModel: 'Buffet stations or drop-off, sometimes with staffed carving and bar.',
    whatChanges:
      'Throughput decides the format. One line for 300 people takes an hour. Many Los Angeles venues also forbid propane and open flame indoors, which rules out live cooking stations and changes the menu before you pick it.',
  },
  {
    id: 'offsites',
    name: 'Offsites and retreats',
    headcount: '15 to 120',
    timing: 'Breakfast, lunch and an afternoon break across one or two days',
    serviceModel: 'Drop-off with insulated transport, or staffed service if the venue has a kitchen.',
    whatChanges:
      'Several deliveries instead of one, and food that survives a morning in a park or on a patio. Coffee and cold drinks are the line item people forget, and the second day rarely wants the same menu as the first.',
  },
  {
    id: 'launches',
    name: 'Product launches and press events',
    headcount: '40 to 300',
    timing: 'Evening, passed service over two to three hours',
    serviceModel: 'Full service with servers, bar and clearing.',
    whatChanges:
      'Guests are standing, holding a drink and talking, so food has to be one-handed. Allergen labeling becomes public-facing rather than internal. A launch open to the public can need a temporary food facility permit from the county health department that an internal office lunch never needs.',
  },
  {
    id: 'holiday',
    name: 'Holiday parties',
    headcount: '30 to 400',
    timing: 'Evening, November and December',
    serviceModel: 'Full service with bar and staff.',
    whatChanges:
      'This is the peak season for every caterer in the county. Minimums rise, available dates disappear, and booking six to ten weeks out is normal rather than early. A venue with a working kitchen is usually cheaper than one where everything arrives in a truck.',
  },
  {
    id: 'training',
    name: 'Training days and multi-day conferences',
    headcount: '20 to 200',
    timing: 'Breakfast, lunch and a refreshment break, repeated daily',
    serviceModel: 'Drop-off, with coffee and snack resets between sessions.',
    whatChanges:
      'The headcount moves as people drop in and out of sessions, so you agree a guaranteed count and a small buffer. Nobody remembers the lunch at these; everybody notices when the coffee runs out at 10am.',
  },
  {
    id: 'film',
    name: 'Film and production crews',
    headcount: '20 to 150',
    timing: 'Call times from 6am, 12-hour days, a second meal after six hours',
    serviceModel: 'Hot delivery to set, plus craft service between meals.',
    whatChanges:
      'There is no kitchen, no loading dock and sometimes no address that survives the day. Crews are fed on a union clock, so a late meal is a real cost rather than an inconvenience. Everything has to hold at temperature outdoors and pack out cleanly.',
  },
];

export interface PriceBand {
  service: string;
  perPerson: string;
  includes: string;
  excludes: string;
}

/**
 * Planning ranges only. The midpoints line up with the rates this site's own
 * estimator uses (taco or casual $25, corporate $35, private party $45,
 * wedding reception $65), so the page and the calculator do not contradict
 * each other. They are not quotes and no caterer in the directory supplied them.
 */
export const PRICE_BANDS: PriceBand[] = [
  {
    service: 'Boxed lunches and drop-off trays',
    perPerson: '$18 to $35',
    includes: 'Food, disposable service, labeled packaging, one delivery inside the caterer\u2019s radius.',
    excludes: 'Staff, china, linen, beverages, setup beyond dropping the boxes, tax and gratuity.',
  },
  {
    service: 'Delivered buffet with setup and chafing dishes',
    perPerson: '$28 to $55',
    includes: 'Food, chafing dishes and serving utensils, setup and a pickup later that day.',
    excludes: 'Servers, plates and glassware if the venue does not supply them, bar, tax and service charge.',
  },
  {
    service: 'Full service with servers and clearing',
    perPerson: '$55 to $110',
    includes: 'Food, one server per 35 guests, setup, service, clearing and trash removal.',
    excludes: 'Rentals, bar, gratuity, overtime past the contracted window, venue fees and tax.',
  },
  {
    service: 'Passed hors d\u2019oeuvres and hosted bar',
    perPerson: '$70 to $150',
    includes: 'Passed and stationed food, bar staff, ice, glassware and clearing.',
    excludes: 'The alcohol itself in many quotes, specialty glassware, permits, security and tax.',
  },
];

export interface CostComponent {
  label: string;
  detail: string;
}

export const COST_COMPONENTS: CostComponent[] = [
  {
    label: 'Per-person food cost',
    detail:
      'The headline number, and the only one most caterers will put in an email before they know your menu. It almost never includes the lines below.',
  },
  {
    label: 'Staffing',
    detail:
      'Charged per server, not per guest, and priced by the hour or by the service. This site\u2019s estimator assumes one server per 35 guests at about $250 each. A plated dinner for 40 needs more people per guest than a buffet for 40.',
  },
  {
    label: 'Bar service',
    detail:
      'Either a per-guest bar package, a per-drink charge, or a corkage and bartender fee if you supply the alcohol. The estimator uses about $12 per guest for bar service, which is the service and the drinks together.',
  },
  {
    label: 'Rentals',
    detail:
      'Plates, glassware, flatware, linen and furniture when the venue does not supply them. The estimator uses about $8 per guest. A hotel ballroom usually includes these; a raw event space usually does not.',
  },
  {
    label: 'Delivery and setup',
    detail:
      'Often free inside a radius from the caterer\u2019s kitchen and charged per mile beyond it. Downtown towers, studios and venues with a loading dock can add a dock fee, a freight elevator booking or a certificate of insurance requirement that the caterer passes through.',
  },
  {
    label: 'Minimums',
    detail:
      'Most caterers set one, either a dollar minimum on the order or a guest minimum before they will send staff. A drop-off order below the minimum is sometimes allowed with a small-order fee instead. Ask which applies to your address and date.',
  },
  {
    label: 'Service charge',
    detail:
      'When staff are involved, a service charge is usually added to the food and beverage subtotal, commonly in the 18% to 22% range. It is not the same thing as gratuity, though some caterers bundle both into one line. Ask which one you are looking at.',
  },
  {
    label: 'Gratuity',
    detail:
      'Often folded into the service charge as a single line, and sometimes left to your discretion. Two quotes can look 20% apart and be the same price because only one of them includes it.',
  },
  {
    label: 'Sales tax',
    detail:
      'Charged at the rate for the delivery address in Los Angeles County. Rates differ between cities, so the identical order can cost slightly more in one part of the county than another.',
  },
  {
    label: 'Overtime',
    detail:
      'Service windows are usually contracted in hours. A party that runs 45 minutes long can bill a full extra hour of every staff member on site.',
  },
  {
    label: 'Deposit and cancellation',
    detail:
      'A deposit reserves the date and is usually non-refundable inside a set window, often two to four weeks out. Guest-count deadlines matter just as much: after the deadline you pay for the guaranteed number, not the number who showed up.',
  },
];

export const NOT_INCLUDED: string[] = [
  'Servers and bartenders, unless the quote says full service',
  'Plates, glassware, linen and furniture, when the venue does not provide them',
  'Coffee, tea and cold drinks, which are a separate line more often than people expect',
  'Alcohol itself, even when the caterer supplies the bartender',
  'Setup beyond the drop-off point, and anything that has to be moved to another floor',
  'Overtime past the contracted service window',
  'Sales tax, service charge and gratuity',
  'Permits, security, valet and venue fees',
  'Waste removal at venues that require the caterer to pack everything out',
];

export interface QuestionGroup {
  title: string;
  questions: string[];
}

export const VENDOR_QUESTIONS: QuestionGroup[] = [
  {
    title: 'About the quote',
    questions: [
      'Is the per-person price all-in, or food only? What exactly does it cover?',
      'Is the service charge included in that number, and is gratuity separate from it?',
      'Is there an order minimum or a guest minimum, and does my headcount clear it?',
      'What is the delivery fee, and how far is my address from your kitchen?',
      'How many hours of service does the quote include, and what does an extra hour cost?',
      'What is the deadline to change my guest count, and what happens if fewer people come?',
    ],
  },
  {
    title: 'About the food and the kitchen',
    questions: [
      'Who holds the food safety certification for the crew that will be on site?',
      'How do you label allergens, and what do you do for a guest with a severe nut or shellfish allergy?',
      'Can you do vegan, gluten-free, halal or kosher meals, and are they priced differently?',
      'What is on the menu that holds well for two hours, and what should I avoid?',
      'Who is the point of contact on the day, and what is their phone number?',
    ],
  },
  {
    title: 'About the site and the crew',
    questions: [
      'How many servers will be on site, and who supervises them?',
      'Have you worked this venue or this building before? Where do you load in?',
      'Do you need a loading dock booking, a freight elevator or a parking permit?',
      'How much space and power does your setup need, and is there open flame involved?',
      'What happens if the room is not ready when you arrive?',
    ],
  },
  {
    title: 'About the paperwork',
    questions: [
      'Can you issue a certificate of insurance naming our building and landlord as additional insured?',
      'Will you take a purchase order and invoice on net 30, or do you need payment up front?',
      'Can you provide a W-9 and a business license for our vendor file?',
      'What is the cancellation policy in writing, including weather and building closures?',
    ],
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const CORPORATE_FAQ: FaqEntry[] = [
  {
    question: 'How much does corporate catering cost per person in Los Angeles?',
    answer:
      'For planning, boxed lunches and drop-off trays run roughly $18 to $35 per person, a delivered buffet with setup runs about $28 to $55, full service with servers runs about $55 to $110, and passed hors d\u2019oeuvres with a hosted bar runs about $70 to $150. Those are ranges for planning, not quotes, and they exclude sales tax, service charge and gratuity unless stated otherwise.',
  },
  {
    question: 'How much does office lunch catering cost in Los Angeles?',
    answer:
      'It depends on the format. In this directory, published office-lunch prices start from $11 per person for a taco bar and $13 per person for a corporate package, with boxed lunches from $14, lunch boxes at $22 and delivered packages at $35 to $55 per person where caterers publish them. For 25 employees that is roughly $275 to $1,375 before sales tax, delivery and any service charge or gratuity. Caterers that publish no price quote by menu and date, and minimums vary by caterer where none is published.',
  },
  {
    question: 'What is the difference between drop-off and full-service corporate catering?',
    answer:
      'Drop-off means the food arrives, usually in trays or boxes, and your team handles serving and cleanup. Full service means the caterer brings servers who set up, serve, clear and take the trash, and the price per person roughly doubles because you are paying for people and for china. Office lunches are almost always drop-off; client dinners and launches are usually full service.',
  },
  {
    question: 'How far in advance should we book corporate catering in Los Angeles?',
    answer:
      'A drop-off office lunch can often be booked a few business days ahead. A staffed event is safer at two to four weeks. Holiday parties in November and December are the exception: those dates are usually gone six to ten weeks out, and minimums are higher in that window.',
  },
  {
    question: 'What headcount should I give the caterer?',
    answer:
      'Give a guaranteed count, not a hopeful one, and ask what a buffer costs. Most contracts set a deadline, often a few days before the event, after which you pay for the guaranteed number whether or not everyone attends. For a multi-day conference or an all-hands where people drift in and out, ask for a small overage instead of inflating the guarantee.',
  },
  {
    question: 'Can caterers handle dietary restrictions and food allergies?',
    answer:
      'Most can, but the useful question is how they label and separate. Ask who holds the food safety certification, how dishes are labeled on the buffet, whether a severe nut or shellfish allergy can be kept out of the kitchen entirely, and whether vegan or gluten-free meals are priced differently. Get the answer in writing on the quote.',
  },
  {
    question: 'Do corporate caterers deliver to offices and studios across Los Angeles?',
    answer:
      'Coverage varies by caterer and by date. The companies listed on this page work across Downtown LA, the Westside, the San Fernando Valley, the South Bay and Long Beach, but each has its own delivery radius. Burbank and North Hollywood studios and Downtown towers often add load-in requirements, so confirm the address, the dock and the insurance certificate before you book.',
  },
  {
    question: 'What paperwork does a Los Angeles office building usually require from a caterer?',
    answer:
      'A certificate of insurance naming the landlord or building as additional insured is standard, and some buildings want a W-9 and a business license for their vendor file. If your company pays on a purchase order, ask whether the caterer invoices on net 30 before the event, not after.',
  },
];

export const SERVICE_AREAS: string[] = [
  'Downtown LA',
  'Arts District',
  'Koreatown',
  'Century City',
  'Beverly Hills',
  'West Hollywood',
  'Culver City',
  'Santa Monica',
  'El Segundo',
  'Playa Vista',
  'Burbank',
  'North Hollywood',
  'Glendale',
  'Pasadena',
  'Silver Lake',
  'Inglewood',
  'Long Beach',
  'Sherman Oaks',
  'Woodland Hills',
  'Torrance',
];
