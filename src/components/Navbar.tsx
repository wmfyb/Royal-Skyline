import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, PhoneCall, Globe, ChevronDown, Check } from 'lucide-react';
import { Locale, PageRoute } from '../types/index.ts';
import { REGIONS, TRANSLATIONS } from '../i18n/translations.ts';

interface NavbarProps {
  activePage: PageRoute;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenDossier: () => void;
}

const ROUTE_PATHS: Record<PageRoute, string> = {
  inici: '/',
  cataleg: '/cataleg',
  'qui-som': '/qui-som',
  blog: '/blog',
  contacte: '/contacte',
  tracking: '/tracking',
};

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  locale,
  onChangeLocale,
  onNavigate,
  onOpenDossier,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);
  const regionDropdownRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[locale];
  const currentRegion = REGIONS.find((r) => r.locale === locale) ?? REGIONS[0];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        regionDropdownRef.current &&
        !regionDropdownRef.current.contains(event.target as Node)
      ) {
        setRegionMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRegionMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'inici', label: t.nav.inici },
    { id: 'cataleg', label: t.nav.cataleg },
    { id: 'qui-som', label: t.nav['qui-som'] },
    { id: 'blog', label: t.nav.blog },
    { id: 'tracking', label: t.nav.tracking },
    { id: 'contacte', label: t.nav.contacte },
  ];

  const handleLinkClick = (id: PageRoute, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleSelectRegion = (nextLocale: Locale) => {
    onChangeLocale(nextLocale);
    setRegionMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#DDD4C5]/98 backdrop-blur-md border-b border-[#C8BCAB] shadow-sm py-2.5'
          : 'bg-[#DDD4C5]/92 backdrop-blur-sm border-b border-[#C8BCAB]/80 py-3 sm:py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Corporate Logo Image and Royal Skyline Brand Name */}
        <a
          href={ROUTE_PATHS.inici}
          onClick={(e) => handleLinkClick('inici', e)}
          className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer focus:outline-none min-w-0"
        >
          <img
            src="/assets/aistudio/Gold_Minimalist_Skyscraper_Town_Logo_Design__1__e130f20f.webp"
            alt="Royal Skyline Global Logo"
            className="h-8 sm:h-10 lg:h-11 w-auto object-contain rounded-sm group-hover:scale-105 transition-transform shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-sm sm:text-lg lg:text-xl font-bold tracking-tight text-[#231F1C] truncate font-display">
              ROYAL <span className="font-light text-[#574E45]">SKYLINE</span>
            </span>
            <span className="hidden sm:block text-[9px] sm:text-[10px] tracking-widest text-[#8F592B] uppercase font-medium truncate">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegació principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#4A423A]"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(item.id, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap shrink-0 relative py-2 text-sm cursor-pointer ${
                  isActive
                    ? 'text-[#231F1C] font-bold'
                    : 'text-[#4A423A] hover:text-[#1F1C19]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e09f65] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Region/Language selector + Primary Dossier CTA + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Region/Language Dropdown */}
          <div className="relative" ref={regionDropdownRef}>
            <button
              type="button"
              onClick={() => setRegionMenuOpen((prev) => !prev)}
              aria-expanded={regionMenuOpen}
              aria-label={t.regionSelectorLabel}
              className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs font-medium text-[#231F1C] bg-[#EAE3D7]/80 hover:bg-[#EAE3D7] border border-[#C8BCAB] rounded-md transition-colors flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#8F592B] shrink-0" />
              <span className="font-medium text-xs">
                {currentRegion.languageName}
              </span>
              <ChevronDown
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#574E45] transition-transform duration-200 ${
                  regionMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {regionMenuOpen && (
              <div
                role="menu"
                aria-label={t.regionSelectorLabel}
                className="absolute end-0 mt-2 w-44 max-w-[calc(100vw-1.5rem)] bg-white border border-stone-200 rounded-xl shadow-xl py-1.5 z-50 text-start"
              >
                <div className="px-3.5 py-2 border-b border-stone-150">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8F592B]">
                    {t.regionSelectorLabel}
                  </span>
                </div>
                <div className="py-1">
                  {REGIONS.map((region) => {
                    const isSelected = region.locale === locale;
                    return (
                      <button
                        key={region.locale}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectRegion(region.locale)}
                        className={`w-full px-3.5 py-2 text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#f6eee4] text-[#231F1C] font-semibold'
                            : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        <span className="truncate">{region.languageName}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#8F592B] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenDossier}
            className="hidden md:flex px-4 py-2.5 text-xs font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-all shadow-xs hover:shadow-sm whitespace-nowrap shrink-0 items-center gap-1.5 cursor-pointer"
          >
            <span>{t.navDossierCta}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile/Tablet menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 text-[#3B342E] hover:text-[#1F1C19] rounded-md hover:bg-[#D0C5B3]/60 focus:outline-none cursor-pointer"
            aria-label="Obrir menú principal"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#DDD4C5] border-b border-[#C8BCAB] px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[calc(100vh-3.75rem)] overflow-y-auto">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(item.id, e)}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`block text-start px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activePage === item.id
                    ? 'bg-[#D2C5B0] text-[#1F1C19] font-bold'
                    : 'text-[#4A423A] hover:bg-[#D8CCB8] hover:text-[#1F1C19]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Region / Language Quick Grid */}
          <div className="pt-3 border-t border-[#C8BCAB] space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8F592B] px-1 block">
              {t.regionSelectorLabel}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {REGIONS.map((region) => {
                const isSelected = region.locale === locale;
                return (
                  <button
                    key={region.locale}
                    type="button"
                    onClick={() => {
                      onChangeLocale(region.locale);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2 rounded-md text-start text-xs border transition-colors cursor-pointer flex items-center justify-between gap-1.5 min-w-0 ${
                      isSelected
                        ? 'bg-[#26211D] text-white border-[#26211D] font-semibold'
                        : 'bg-[#EAE3D7]/70 text-[#231F1C] border-[#C8BCAB] hover:bg-[#EAE3D7]'
                    }`}
                  >
                    <span className="truncate">{region.languageName}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#e09f65] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#C8BCAB] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDossier();
              }}
              className="w-full py-3 px-4 text-center text-xs font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-colors cursor-pointer shadow-xs"
            >
              {t.navMobileDossierCta}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contacte');
              }}
              className="w-full py-2.5 px-4 text-center text-xs font-medium text-[#231F1C] border border-[#C8BCAB] rounded-md hover:bg-[#D2C5B0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#8F592B]" />
              <span>{t.navMobileContactCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
