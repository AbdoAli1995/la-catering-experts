import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { TacoCateringPage } from './pages/TacoCateringPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyPage } from './pages/CompanyPage';
import { COMPANY_PAGE_BY_VIEW } from './data/companyPages';
import { CorporateCateringPage } from './pages/CorporateCateringPage';
import { WeddingCateringPage } from './pages/WeddingCateringPage';
import { CateringCostsPage } from './pages/CateringCostsPage';
import { CateringCostReportPage } from './pages/CateringCostReportPage';
import { CateringCostLosAngelesPage } from './pages/CateringCostLosAngelesPage';
import { FilmSetCateringPage } from './pages/FilmSetCateringPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AddBusinessPage } from './pages/AddBusinessPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { DoNotSellPage } from './pages/DoNotSellPage';
import { AreaCateringPage } from './pages/AreaCateringPage';
import { GuideTacosPerPersonPage } from './pages/GuideTacosPerPersonPage';
import { AREA_PAGE_BY_ID } from './data/areaPages';
import { SEO, SITE, resolvePathname } from './routes';

const setMeta = (name: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setOgMeta = (property: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const applyRouteSeo = (viewKey: string) => {
  const seo = SEO[viewKey] ?? SEO.calculator;
  const canonicalUrl = `${SITE}${seo.path}`;

  document.title = seo.title;
  setMeta('description', seo.description);
  setMeta('robots', 'index, follow');
  setOgMeta('og:title', seo.title);
  setOgMeta('og:description', seo.description);
  setOgMeta('og:url', canonicalUrl);
  setCanonical(canonicalUrl);
};

interface AppProps {
  /** Path to render on first paint. The prerenderer passes the route it is writing; the browser omits it. */
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const initialRoute = resolvePathname(
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const [currentView, setCurrentView] = useState<string>(initialRoute.view);
  const companyPage = COMPANY_PAGE_BY_VIEW.get(currentView);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [locationQuery, setLocationQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Handle URL path mapping & clean canonical normalization
  useEffect(() => {
    const handlePathChange = () => {
      const { view, cleanPath } = resolvePathname(window.location.pathname);

      if (window.location.pathname !== cleanPath) {
        window.history.replaceState({}, '', `${cleanPath}${window.location.search}${window.location.hash}`);
      }

      setCurrentView(view);
      applyRouteSeo(view);
    };

    // Run on initial load
    handlePathChange();

    window.addEventListener('popstate', handlePathChange);
    return () => window.removeEventListener('popstate', handlePathChange);
  }, []);

  // Update title, description and canonical per page (SEO)
  useEffect(() => {
    applyRouteSeo(currentView);
  }, [currentView]);

  const navigateTo = useCallback((view: string) => {
    const targetView = SEO[view] ? view : 'calculator';
    const newPath = SEO[targetView].path;

    if (window.location.pathname !== newPath) {
      window.history.pushState({}, '', newPath);
    }

    setCurrentView(targetView);
    applyRouteSeo(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchTransfer = (query: string, location: string) => {
    setSearchQuery(query);
    setLocationQuery(location);
    setActiveFilter('all');
  };

  const handleCategoryFilterTransfer = (category: string) => {
    setActiveFilter(category);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f7] text-[#1a1a1a]">
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
      />

      <main id="main-content" className="flex-1">
        {currentView === 'calculator' && (
          <HomePage
            onNavigate={navigateTo}
            onSearchTransfer={handleSearchTransfer}
            onCategoryFilterTransfer={handleCategoryFilterTransfer}
          />
        )}

        {currentView === 'taco-catering' && (
          <TacoCateringPage onNavigate={navigateTo} />
        )}

        {currentView === 'companies' && (
          <CompaniesPage
            onNavigate={navigateTo}
            activeFilter={activeFilter}
            searchQuery={searchQuery}
            locationQuery={locationQuery}
          />
        )}

        {companyPage && <CompanyPage company={companyPage.company} />}

        {currentView === 'wedding-catering' && (
          <WeddingCateringPage onNavigate={navigateTo} />
        )}

        {currentView === 'corporate-catering' && (
          <CorporateCateringPage onNavigate={navigateTo} />
        )}

        {currentView === 'catering-costs' && <CateringCostsPage onNavigate={navigateTo} />}

        {currentView === 'catering-cost-report' && (
          <CateringCostReportPage onNavigate={navigateTo} />
        )}

        {currentView === 'catering-cost-los-angeles' && (
          <CateringCostLosAngelesPage onNavigate={navigateTo} />
        )}

        {currentView === 'film-set-catering' && <FilmSetCateringPage onNavigate={navigateTo} />}

        {currentView === 'guide-tacos-per-person' && (
          <GuideTacosPerPersonPage onNavigate={navigateTo} />
        )}

        {currentView === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentView === 'contact' && <ContactPage onNavigate={navigateTo} />}

        {currentView === 'list-your-business' && <AddBusinessPage onNavigate={navigateTo} />}

        {currentView === 'privacy' && <PrivacyPage onNavigate={navigateTo} />}

        {currentView === 'terms' && <TermsPage onNavigate={navigateTo} />}

        {currentView === 'do-not-sell' && <DoNotSellPage onNavigate={navigateTo} />}

        {/* Area pages under /catering/. One definition in src/data/areaPages.ts
            is all a new area needs; this block picks it up automatically. */}
        {AREA_PAGE_BY_ID[currentView] && (
          <AreaCateringPage area={AREA_PAGE_BY_ID[currentView]} onNavigate={navigateTo} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <CookieBanner onViewPrivacy={() => navigateTo('privacy')} />
    </div>
  );
}

export default App;
