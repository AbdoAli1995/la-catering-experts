import { ALL_COMPANIES } from './caterers';
import type { CateringCompany, ServiceStyle } from '../types';

/**
 * The one wedding definition used across the site.
 *
 * A company counts as a wedding caterer only when `weddings` is in its
 * structured `categories`, which were re-reviewed 2026-12-22 against every
 * company's own website: a company is classified weddings only when its own
 * site explicitly advertises wedding catering. Free-text tags are descriptive
 * labels, not a second classification system.
 */
export const WEDDING_CATERERS: CateringCompany[] = ALL_COMPANIES.filter((company) =>
  company.categories.includes('weddings')
);

const countStyle = (style: ServiceStyle) =>
  WEDDING_CATERERS.filter((company) => company.serviceStyles?.includes(style)).length;

export const WEDDING_STATS = {
  caterers: WEDDING_CATERERS.length,
  fullService: countStyle('full-service'),
  dropOff: countStyle('drop-off'),
  buffet: countStyle('buffet'),
  boxedLunch: countStyle('boxed-lunch'),
  noStatedStyle: WEDDING_CATERERS.filter((company) => !company.serviceStyles?.length).length,
  withPublishedPrice: WEDDING_CATERERS.filter((company) => company.price).length,
  withoutPublishedPrice: WEDDING_CATERERS.filter((company) => !company.price).length,
  weddingsOnly: WEDDING_CATERERS.filter((company) => company.categories.length === 1).length,
};

export interface WeddingFaq {
  question: string;
  answer: string;
}

export const WEDDING_FAQ: WeddingFaq[] = [
  {
    question: 'How many wedding caterers in Los Angeles are listed here?',
    answer: `${WEDDING_STATS.caterers} companies in this directory list weddings among the work they advertise. ${WEDDING_STATS.weddingsOnly} list weddings as their only category; the rest also list corporate, breakfast, film, taco or vegan work. The list is compiled from public information and is not ranked, rated or paid for.`,
  },
  {
    question: 'What service styles do Los Angeles wedding caterers here state?',
    answer: `${WEDDING_STATS.fullService} state full service, ${WEDDING_STATS.buffet} state buffet, ${WEDDING_STATS.dropOff} state drop-off and ${WEDDING_STATS.boxedLunch} state boxed lunch; some state more than one. ${WEDDING_STATS.noStatedStyle} state no service style in their listing, which means it has to be confirmed with the company rather than assumed.`,
  },
  {
    question: 'Do these wedding caterers publish prices?',
    answer: `Only ${WEDDING_STATS.withPublishedPrice} of the ${WEDDING_STATS.caterers} publish any figure, and none of those figures is published as a wedding package price. Each one is shown with the menu or package it actually belongs to, so it is a starting point for a quote conversation, not a reception total.`,
  },
  {
    question: 'How do I shortlist wedding caterers in Los Angeles?',
    answer:
      'Start with the venue and date, then the format: plated full service, staffed buffet or stations, drop-off, or a taco bar. Send the same date, venue address, guest count, service window and dietary counts to each caterer, and ask for food, staffing, service charge, gratuity, rentals and tax as separate lines so the quotes can be compared.',
  },
  {
    question: 'Can a taco cart cater a wedding in Los Angeles?',
    answer:
      'Yes, when the venue allows the cart, truck or cooking setup and the service window fits the reception. The taco catering page lists the cart and truck operators with their published guest minimums and starting prices; confirm open-flame rules, parking or loading access, staffing and cleanup with both the venue and the caterer.',
  },
];
