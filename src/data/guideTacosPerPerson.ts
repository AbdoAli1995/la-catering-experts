/**
 * Data for the taco portion guide at /guides/how-many-tacos-per-person.
 *
 * The FAQ answers here are the same words shown on the page: the Article and
 * FAQPage JSON-LD is built from this file, and structured data that does not
 * match the visible page is a liability, not a shortcut.
 */

export const GUIDE_TACOS = {
  path: '/guides/how-many-tacos-per-person',
  title: 'How Many Tacos Per Person? Los Angeles Catering Guide',
  description:
    'Plan 2 tacos per person for an office lunch, 3 for dinner and 3 to 4 for a wedding or evening reception, with totals for 10, 25, 50 and 100 guests.',
  published: '2026-12-19',
  updated: '2026-12-22',
  author: 'Los Angeles Catering Experts',
} as const;

export interface GuideFaqEntry {
  question: string;
  answer: string;
}

export const GUIDE_TACOS_FAQ: GuideFaqEntry[] = [
  {
    question: 'How many tacos should I plan per person?',
    answer:
      'Three tacos per adult for a dinner, two if the meal comes with heavy sides like rice and beans, and four or more for teenagers, sports teams and crew meals. Children under ten count as half an adult.',
  },
  {
    question: 'How many tacos for 50 guests?',
    answer:
      'For a dinner, 150 tacos plus a small buffer, so about 165. That is 12 to 19 pounds of cooked meat.',
  },
  {
    question: 'Is three tacos per person enough at a wedding?',
    answer:
      'Yes, if there are sides and a second course. If tacos are the only food and the reception runs four hours, plan for four per person.',
  },
  {
    question: 'How many tacos for 25 guests?',
    answer:
      'Before a buffer, plan on 50 tacos for an office lunch with heavy sides at 2 per person, 75 for a party or dinner at 3 per person, and 75 to 100 for a wedding or evening reception at 3 to 4 per person. For a 25-guest dinner, a 10 to 15 percent buffer brings the order to 83 to 87 tacos.',
  },
  {
    question: 'Should I order extra tacos beyond the guest count?',
    answer:
      'Yes. After multiplying adult-equivalent guests by the per-person number for your event, add 10 to 15 percent and round up. A 50-guest dinner therefore starts at 150 tacos and becomes 165 to 173 with the buffer.',
  },
  {
    question: 'How much meat do I need for 100 tacos?',
    answer:
      '100 tacos is roughly 33 people at three tacos each, which works out to 8 to 13 pounds of cooked meat. Plan on 4 to 6 ounces of cooked meat per person to support three tacos.',
  },
];

export const GUIDE_TACOS_SOURCES = [
  {
    label: 'DoorDash for Business, "Office Taco Bar Ideas: What to Order and How to Set It Up"',
    url: 'https://business.doordash.com/en-us/blog/taco-bar-ideas',
  },
  {
    label: 'Chapala Cafe & Grill, "How Much Mexican Food Do I Need Per Person?"',
    url: 'https://chapalacafeandgrill.com/how-much-food-per-person-catering',
  },
];
