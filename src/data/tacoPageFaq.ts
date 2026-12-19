/**
 * The Q&A block on /taco-catering, in one place.
 *
 * The page renders these entries and the prerenderer builds the page's FAQPage
 * JSON-LD from the same array, so the structured data can never say something
 * the visitor does not see. Change a question here and both move together.
 *
 * The cost figures repeat the published brackets the page already quotes; they
 * are not a new source and must not drift from it.
 */

export interface TacoPageFaqEntry {
  question: string;
  answer: string;
}

export const TACO_PAGE_FAQ: TacoPageFaqEntry[] = [
  {
    question: 'Can you serve taco catering inside a convention center or hotel ballroom?',
    answer:
      'It depends on the venue’s rules on open flame, not on the caterer. Ask the venue for its cooking policy and its list of approved caterers first, then ask the caterer whether the cart runs without propane.',
  },
  {
    question: 'How much is taco catering for a 500-person conference?',
    answer:
      'Between $11 and $25 per person on the published Los Angeles brackets, so roughly $5,500 to $12,500 before tax, service charge and gratuity. Staffing, the venue’s service charge and rentals sit on top.',
  },
  {
    question: 'How long does it take to serve tacos to 500 people?',
    answer:
      'About an hour on a single line. For a 45-minute break that means two or three stations, or tableside service, planned into the run sheet before the day rather than discovered on it.',
  },
];
