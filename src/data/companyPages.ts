import { ALL_COMPANIES } from './caterers';
import type { CateringCompany } from '../types';

export const CATEGORY_LABELS: Record<string, string> = {
  weddings: 'Wedding Catering',
  corporate: 'Corporate Events',
  breakfast: 'Breakfast & Brunch',
  tacos: 'Taco Catering',
  vegan: 'Vegan Catering',
  film: 'Film & TV Sets',
};

function companySlug(name: string) {
  return name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const COMPANY_PAGES = ALL_COMPANIES.map((company) => {
  const slug = companySlug(company.name);
  return {
    company,
    slug,
    path: `/companies/${slug}`,
    view: `company:${slug}`,
    title: company.name.length > 26 ? `${company.name} | LA Catering Directory` : `${company.name} | Los Angeles Catering Directory`,
    description: (() => {
      const cats = company.categories.map((key) => CATEGORY_LABELS[key] ?? key).join(', ');
      const area = company.area.replace(/\s*\([^)]*\)/g, '');
      const base = cats ? `${company.name}: ${cats}. Serves ${area}.` : `${company.name} in the Los Angeles catering directory. Serves ${area}.`;
      return base.length < 100 ? `${base} Listed in the Los Angeles catering directory.` : base;
    })(),
  };
});

const bySlug = new Map(COMPANY_PAGES.map((page) => [page.slug, page]));
if (bySlug.size !== COMPANY_PAGES.length || bySlug.has('')) {
  throw new Error('Company directory pages must have unique, nonempty slugs.');
}

export const COMPANY_PAGE_BY_VIEW = new Map(COMPANY_PAGES.map((page) => [page.view, page]));

export const companyPath = (company: Pick<CateringCompany, 'name'>) => `/companies/${companySlug(company.name)}`;

export function publishedGuestPrice(company: CateringCompany) {
  const price = company.price;
  if (price?.unit === 'per person' && Number.isFinite(price.amount) && price.amount > 0) return price;
  const amount = Number(company.startingPrice?.replace(/[^0-9.]/g, ''));
  return company.startingPrice?.toLowerCase().includes('person') && Number.isFinite(amount) && amount > 0
    ? { amount, unit: 'per person', qualifier: 'from', note: company.minGuests ? `${company.minGuests}-guest minimum.` : undefined }
    : undefined;
}

export function companyEstimatePath(company: CateringCompany) {
  return publishedGuestPrice(company) ? `/?caterer=${companySlug(company.name)}#estimator` : '/#estimator';
}

export function companyForEstimate(slug: string | null) {
  const company = slug ? bySlug.get(slug)?.company : undefined;
  const price = company && publishedGuestPrice(company);
  return company && price ? { company, price } : null;
}

function areaNames(area: string) {
  return area.toLowerCase().replace(/\([^)]*\)/g, '').split(/\s*(?:,|&|\/|\band\b)\s*/)
    .map((part) => part.trim())
    .filter((part) => part && !['los angeles', 'greater la', 'greater los angeles', 'los angeles county', 'surrounding areas'].includes(part));
}

export function relatedCompanies(company: CateringCompany) {
  const areas = areaNames(company.area);
  return ALL_COMPANIES.filter((entry) => entry.id !== company.id)
    .map((entry) => {
      const sharedAreas = areaNames(entry.area).filter((area) => areas.includes(area)).length;
      const sharedCategories = entry.categories.filter((category) => company.categories.includes(category)).length;
      return { entry, sharedAreas, sharedCategories };
    })
    .filter(({ sharedAreas, sharedCategories }) => sharedAreas > 0 || sharedCategories > 0)
    .sort((a, b) => b.sharedAreas - a.sharedAreas || b.sharedCategories - a.sharedCategories || a.entry.name.localeCompare(b.entry.name))
    .slice(0, 4)
    .map(({ entry }) => entry);
}
