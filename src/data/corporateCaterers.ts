import { CATERING_COMPANIES } from './caterers';
import type { CateringCompany } from '../types';

/**
 * Every company in the directory tagged corporate, one entry per brand.
 *
 * Shared by the /corporate-catering page and the structured data the
 * prerenderer writes for it, so the list a crawler reads and the list a
 * visitor sees cannot drift apart.
 */
export const CORPORATE_CATERERS: CateringCompany[] = (() => {
  const seen = new Set<string>();
  return CATERING_COMPANIES.filter((company) => {
    if (!company.categories.includes('corporate')) return false;
    const key = company.name.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
