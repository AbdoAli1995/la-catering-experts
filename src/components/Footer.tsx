import React from 'react';
import { AREA_LINKS } from '../data/areaPages';

interface FooterProps {
  onNavigate: (view: string) => void;
}

const VIEW_PATHS: Record<string, string> = {
  calculator: '/',
  'taco-catering': '/taco-catering',
  companies: '/companies',
  'wedding-catering': '/wedding-catering',
  'corporate-catering': '/corporate-catering',
  'film-set-catering': '/film-set-catering',
  'catering-costs': '/catering-costs',
  'catering-cost-los-angeles': '/catering-cost/los-angeles',
  'list-your-business': '/list-your-business',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  'do-not-sell': '/do-not-sell',
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, view: string) => {
    e.preventDefault();
    onNavigate(view);
  };

  const getHref = (view: string) => VIEW_PATHS[view] || '/';

  return (
    <footer className="bg-white border-t border-gray-200 mt-16 py-12 text-sm text-gray-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="font-bold text-gray-900 text-base mb-2">Los Angeles Catering Experts</h3>
            <p className="text-gray-600 max-w-md text-xs leading-relaxed mb-4">
              Helping Southern California event hosts and coordinators compare vetted caterers, tacos, private chefs,
              and accurate portion budgets across Los Angeles County without surprises.
            </p>
            <p className="text-xs text-gray-400">
              Listings are compiled from public information and verified provider submissions. They are not direct endorsements.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-3">Directory & Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={getHref('calculator')}
                  onClick={(e) => handleLinkClick(e, 'calculator')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Catering Cost Estimator
                </a>
              </li>
              <li>
                <a
                  href={getHref('catering-costs')}
                  onClick={(e) => handleLinkClick(e, 'catering-costs')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  What Catering Costs in LA
                </a>
              </li>
              <li>
                <a
                  href={getHref('catering-cost-los-angeles')}
                  onClick={(e) => handleLinkClick(e, 'catering-cost-los-angeles')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Catering Cost in Los Angeles
                </a>
              </li>
              <li>
                <a
                  href={getHref('corporate-catering')}
                  onClick={(e) => handleLinkClick(e, 'corporate-catering')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Corporate Catering in Los Angeles
                </a>
              </li>
              <li>
                <a
                  href={getHref('wedding-catering')}
                  onClick={(e) => handleLinkClick(e, 'wedding-catering')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Wedding Catering in Los Angeles
                </a>
              </li>
              <li>
                <a
                  href={getHref('film-set-catering')}
                  onClick={(e) => handleLinkClick(e, 'film-set-catering')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Film Set Catering in Los Angeles
                </a>
              </li>
              <li>
                <a
                  href={getHref('taco-catering')}
                  onClick={(e) => handleLinkClick(e, 'taco-catering')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Taco Catering in Los Angeles
                </a>
              </li>
              <li>
                <a
                  href={getHref('companies')}
                  onClick={(e) => handleLinkClick(e, 'companies')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  LA Catering Companies Directory
                </a>
              </li>
              <li>
                <a
                  href={getHref('list-your-business')}
                  onClick={(e) => handleLinkClick(e, 'list-your-business')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  List or Claim Your Business
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-3">Company & Privacy</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={getHref('about')}
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  About Us & Evaluation Standards
                </a>
              </li>
              <li>
                <a
                  href={getHref('contact')}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href={getHref('privacy')}
                  onClick={(e) => handleLinkClick(e, 'privacy')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={getHref('terms')}
                  onClick={(e) => handleLinkClick(e, 'terms')}
                  className="text-gray-600 hover:text-amber-700 text-left"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href={getHref('do-not-sell')}
                  onClick={(e) => handleLinkClick(e, 'do-not-sell')}
                  className="text-gray-600 hover:text-amber-700 text-left font-medium text-amber-800"
                >
                  Do Not Sell My Personal Information (CCPA)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100">
          <h4 className="font-semibold text-gray-900 text-xs uppercase tracking-wider mb-3">Catering by area</h4>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {AREA_LINKS.map((area) => (
              <li key={area.id}>
                <a
                  href={area.path}
                  onClick={(e) => handleLinkClick(e, area.id)}
                  className="text-gray-600 hover:text-amber-700"
                >
                  Catering in {area.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 Los Angeles Catering Experts. All rights reserved.</p>
          <div className="flex gap-4">
            <a
              href={getHref('privacy')}
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-gray-800"
            >
              Privacy
            </a>
            <span>&middot;</span>
            <a
              href={getHref('terms')}
              onClick={(e) => handleLinkClick(e, 'terms')}
              className="hover:text-gray-800"
            >
              Terms
            </a>
            <span>&middot;</span>
            <a
              href={getHref('do-not-sell')}
              onClick={(e) => handleLinkClick(e, 'do-not-sell')}
              className="hover:text-gray-800"
            >
              Do Not Sell
            </a>
            <span>&middot;</span>
            <a
              href={getHref('contact')}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-gray-800"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
