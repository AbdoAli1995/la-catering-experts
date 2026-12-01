import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { TacoCateringPage } from './pages/TacoCateringPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AddBusinessPage } from './pages/AddBusinessPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { DoNotSellPage } from './pages/DoNotSellPage';

const SITE = 'https://losangelescateringexperts.com';

interface SeoConfig {
  path: string;
  title: string;
  description: string;
}

const SEO: Record<string, SeoConfig> = {
  calculator: {
    path: '/',
    title: 'LA Catering Cost Calculator | Los Angeles Catering Experts',
    description:
      'Get an instant catering quote for your Los Angeles event. Weddings, corporate events, private parties and taco bars across Downtown LA, Beverly Hills, Santa Monica, and Pasadena.',
  },
  'taco-catering': {
    path: '/taco-catering',
    title: 'Taco Catering in Los Angeles | Los Angeles Catering Experts',
    description:
      'Compare taco carts, food trucks and taco bar catering services across Downtown LA, East Los Angeles, Silver Lake, West Hollywood, Burbank, Glendale, Pasadena, and the South Bay.',
  },
  companies: {
    path: '/companies',
    title: 'LA Catering Companies Directory | Los Angeles Catering Experts',
    description:
      'Browse Los Angeles caterers for weddings, corporate events, tacos and film sets across Culver City, Beverly Hills, West Hollywood, Inglewood, Long Beach, and Greater LA.',
  },
  about: {
    path: '/about',
    title: 'About Us | Los Angeles Catering Experts',
    description:
      'Learn how Los Angeles Catering Experts helps event hosts compare caterers and estimate catering costs across Los Angeles County.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | Los Angeles Catering Experts',
    description:
      'Contact Los Angeles Catering Experts with questions, feedback or listing requests across Greater Los Angeles.',
  },
  'list-your-business': {
    path: '/list-your-business',
    title: 'List Your Catering Business in Los Angeles | Los Angeles Catering Experts',
    description:
      'Get in front of people searching for caterers, taco carts, food trucks, and event chefs across Greater Los Angeles.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Los Angeles Catering Experts',
    description:
      'Privacy policy and data handling practices for Los Angeles Catering Experts.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | Los Angeles Catering Experts',
    description:
      'Terms and conditions for using Los Angeles Catering Experts.',
  },
  'do-not-sell': {
    path: '/do-not-sell',
    title: 'Do Not Sell or Share My Personal Information | Los Angeles Catering Experts',
    description:
      'Opt-out of personal information sharing under CCPA/CPRA guidelines.',
  },
};

const ROUTE_ALIASES: Record<string, string> = {
  '': 'calculator',
  'taco-catering': 'taco-catering',
  'taco-catering-los-angeles.html': 'taco-catering',
  companies: 'companies',
  'companies.html': 'companies',
  about: 'about',
  'about.html': 'about',
  contact: 'contact',
  'contact.html': 'contact',
  'list-your-business': 'list-your-business',
  'list-your-business.html': 'list-your-business',
  'add-business': 'list-your-business',
  'add-business.html': 'list-your-business',
  privacy: 'privacy',
  'privacy-policy': 'privacy',
  'privacy.html': 'privacy',
  terms: 'terms',
  'terms.html': 'terms',
  'do-not-sell': 'do-not-sell',
  'do-not-sell.html': 'do-not-sell',
};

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

const resolvePathname = (rawPathname: string): { view: string; cleanPath: string } => {
  const normalized = rawPathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const view = ROUTE_ALIASES[normalized] ?? 'calculator';
  const cleanPath = SEO[view]?.path ?? '/';
  return { view, cleanPath };
};

export function App() {
  const initialRoute = resolvePathname(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const [currentView, setCurrentView] = useState<string>(initialRoute.view);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [locationQuery, setLocationQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Handle URL path mapping & clean canonical normalization
  useEffect(() => {
    const handlePathChange = () => {
      const { view, cleanPath } = resolvePathname(window.location.pathname);

      if (window.location.pathname !== cleanPath) {
        window.history.replaceState({}, '', cleanPath);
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

      <main className="flex-1">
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

        {currentView === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentView === 'contact' && <ContactPage onNavigate={navigateTo} />}

        {currentView === 'list-your-business' && <AddBusinessPage onNavigate={navigateTo} />}

        {currentView === 'privacy' && <PrivacyPage onNavigate={navigateTo} />}

        {currentView === 'terms' && <TermsPage onNavigate={navigateTo} />}

        {currentView === 'do-not-sell' && <DoNotSellPage onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} />

      <CookieBanner onViewPrivacy={() => navigateTo('privacy')} />
    </div>
  );
}

export default App;
