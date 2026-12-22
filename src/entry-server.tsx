/**
 * Build-time entry used by scripts/prerender.mjs.
 *
 * Renders one route to HTML with the same React tree the browser hydrates, so
 * the markup written to dist/*.html matches what the client expects on load.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { SEO, PRERENDER_ROUTES, SITE } from './routes';
export { AREA_PAGES } from './data/areaPages';
export { ALL_COMPANIES, TACO_PROVIDERS } from './data/caterers';
export { COMPANY_PAGES } from './data/companyPages';
export { photoFor } from './data/companyPhotos';
export { formatPrice } from './components/VendorDetails';
export { COMPANIES_FAQ } from './data/companiesDirectory';
export { CORPORATE_FAQ } from './data/corporateCatering';
export { COST_FAQ } from './data/cateringCosts';
export { REPORT_PATH, REPORT_CHECKED, REPORT_FAQ, REPORT_STATS } from './data/cateringCostReport';
export { COST_LOS_ANGELES_FAQ } from './data/cateringCostLosAngeles';
export { CORPORATE_CATERERS } from './data/corporateCaterers';
export { FILM_CATERERS } from './data/filmCaterers';
export { FILM_FAQ } from './data/filmSetCatering';
export { GUIDE_TACOS, GUIDE_TACOS_FAQ } from './data/guideTacosPerPerson';
export { TACO_PAGE_FAQ } from './data/tacoPageFaq';
export { WEDDING_CATERERS, WEDDING_FAQ } from './data/weddingCaterers';

export function render(pathname: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={pathname} />
    </React.StrictMode>
  );
}
