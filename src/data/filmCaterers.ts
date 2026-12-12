import { CATERING_COMPANIES } from './caterers';
import type { CateringCompany } from '../types';

/**
 * Every company in the directory tagged film, one entry per brand.
 *
 * Shared by the /film-set-catering page and the structured data the
 * prerenderer writes for it, so the list a crawler reads and the list a
 * visitor sees cannot drift apart.
 */
export const FILM_CATERERS: CateringCompany[] = (() => {
  const seen = new Set<string>();
  return CATERING_COMPANIES.filter((company) => {
    if (!company.categories.includes('film')) return false;
    const key = company.name.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();

export interface FilmGroup {
  id: string;
  /** Where these caterers publish coverage, named after the areas they list. */
  label: string;
  catererIds: string[];
}

/**
 * The directory's film caterers, grouped by the part of the county they list.
 * The grouping is ours; the area string on each card is the directory's own.
 */
export const FILM_GROUPS: FilmGroup[] = [
  {
    id: 'valley',
    label: 'Burbank, Glendale & the San Fernando Valley',
    catererIds: ['love-catering', 'marbled-la', 'touch-of-paradise'],
  },
  {
    id: 'westside',
    label: 'Westside, LAX & the South Bay',
    catererIds: ['fundamental-events', '310-catering'],
  },
  {
    id: 'sgv',
    label: 'Pasadena & the San Gabriel Valley',
    catererIds: ['may-catering-la'],
  },
  {
    id: 'county',
    label: 'Across Los Angeles County',
    catererIds: ['kmr-gourmet-catering', 'seventeen-catering', 'carmelized-productions'],
  },
];

/** Groups with the companies resolved, and empty groups dropped. */
export const FILM_GROUPS_WITH_CATERERS = FILM_GROUPS.map((group) => ({
  ...group,
  caterers: group.catererIds
    .map((id) => FILM_CATERERS.find((company) => company.id === id))
    .filter((company): company is CateringCompany => Boolean(company)),
})).filter((group) => group.caterers.length > 0);
