import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { CatalogSection } from './components/CatalogSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { BlogSection } from './components/BlogSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import TrackingPage from './app/tracking/page.tsx';
import { Footer } from './components/Footer.tsx';
import { ProjectModal } from './components/ProjectModal.tsx';
import { ArticleModal } from './components/ArticleModal.tsx';
import { LegalModal } from './components/LegalModal.tsx';
import { Project, BlogPost, LegalDocType, PageRoute, City, Locale } from './types/index.ts';
import { REGIONS, TRANSLATIONS } from './i18n/translations.ts';
import { getLocalizedBlogPosts, getLocalizedProjects } from './i18n/localizedContent.ts';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  inici: '/',
  cataleg: '/cataleg',
  'qui-som': '/qui-som',
  blog: '/blog',
  contacte: '/contacte',
  tracking: '/tracking',
};

const LOCALE_STORAGE_KEY = 'royal_skyline_locale';

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (saved && REGIONS.some((r) => r.locale === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ca';
}

function getRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  switch (path) {
    case '/cataleg':
      return 'cataleg';
    case '/qui-som':
      return 'qui-som';
    case '/blog':
      return 'blog';
    case '/contacte':
      return 'contacte';
    case '/tracking':
      return 'tracking';
    default:
      return 'inici';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getRouteFromLocation());
  const [catalogCityFilter, setCatalogCityFilter] = useState<'All' | City>('All');
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale());

  // Modals state stored by ID so switching region/language keeps modals translated live
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projectModalMode, setProjectModalMode] = useState<'reserve' | 'specs'>('reserve');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [selectedLegal, setSelectedLegal] = useState<LegalDocType | null>(null);

  const localizedProjects = getLocalizedProjects(locale);
  const localizedPosts = getLocalizedBlogPosts(locale);

  const selectedProject =
    selectedProjectId ? localizedProjects.find((p) => p.id === selectedProjectId) ?? null : null;
  const selectedArticle =
    selectedArticleId ? localizedPosts.find((p) => p.id === selectedArticleId) ?? null : null;

  // Sync HTML lang, dir (RTL support for Arabic), localStorage, and document title
  useEffect(() => {
    const region = REGIONS.find((r) => r.locale === locale) ?? REGIONS[0];
    document.documentElement.lang = locale;
    document.documentElement.dir = region.dir;
    document.title = TRANSLATIONS[locale].pageTitles[activePage];
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, activePage]);

  // Navigate to a separate page with browser history & scroll reset
  const handleNavigate = useCallback(
    (page: PageRoute, cityFilter: 'All' | City = 'All') => {
      setActivePage(page);
      if (page === 'cataleg') {
        setCatalogCityFilter(cityFilter);
      }

      const targetPath = ROUTE_TO_PATH[page];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page }, '', targetPath);
      }

      document.title = TRANSLATIONS[locale].pageTitles[page];
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [locale]
  );

  // Sync browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = getRouteFromLocation();
      setActivePage(nextRoute);
      document.title = TRANSLATIONS[locale].pageTitles[nextRoute];
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [locale]);

  // Keyboard shortcut to close any open modal with Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
        setSelectedArticleId(null);
        setSelectedLegal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers for interactive actions
  const handleOpenReserve = (project: Project) => {
    setSelectedProjectId(project.id);
    setProjectModalMode('reserve');
  };

  const handleOpenSpecs = (project: Project) => {
    setSelectedProjectId(project.id);
    setProjectModalMode('specs');
  };

  const handleOpenGeneralDossier = () => {
    setSelectedProjectId(localizedProjects[0].id);
    setProjectModalMode('reserve');
  };

  const handleSelectArticle = (post: BlogPost) => {
    setSelectedArticleId(post.id);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F8F7F4] text-stone-900 flex flex-col font-sans selection:bg-[#e09f65]/30 selection:text-[#1F1C19]">
      {/* 1. Navbar Superior */}
      <Navbar
        activePage={activePage}
        locale={locale}
        onChangeLocale={setLocale}
        onNavigate={(page) => handleNavigate(page)}
        onOpenDossier={handleOpenGeneralDossier}
      />

      {/* Active Page View */}
      <main className="flex-1 flex flex-col">
        {activePage === 'inici' && (
          <HeroSection
            locale={locale}
            onExploreCatalog={(city) => handleNavigate('cataleg', city ?? 'All')}
            onSelectProject={handleOpenReserve}
            onRequestDossier={handleOpenGeneralDossier}
            onNavigatePage={(page) => handleNavigate(page)}
          />
        )}

        {activePage === 'cataleg' && (
          <CatalogSection
            locale={locale}
            initialCity={catalogCityFilter}
            onSelectProject={handleOpenReserve}
            onOpenSpecs={handleOpenSpecs}
          />
        )}

        {activePage === 'qui-som' && (
          <AboutSection locale={locale} onNavigate={(page) => handleNavigate(page)} />
        )}

        {activePage === 'blog' && (
          <BlogSection locale={locale} onSelectArticle={handleSelectArticle} />
        )}

        {activePage === 'contacte' && <ContactSection locale={locale} />}

        {activePage === 'tracking' && (
          <TrackingPage locale={locale} onNavigate={(page) => handleNavigate(page)} />
        )}
      </main>

      {/* Footer Corporatiu */}
      <Footer
        locale={locale}
        onOpenLegal={(type) => setSelectedLegal(type)}
        onNavigate={(page) => handleNavigate(page)}
      />

      {/* Interactive Modals */}
      <ProjectModal
        locale={locale}
        project={selectedProject}
        mode={projectModalMode}
        onClose={() => setSelectedProjectId(null)}
      />

      <ArticleModal
        locale={locale}
        post={selectedArticle}
        onClose={() => setSelectedArticleId(null)}
      />

      <LegalModal
        locale={locale}
        type={selectedLegal}
        onClose={() => setSelectedLegal(null)}
      />
    </div>
  );
}
