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
          ? 'bg-[#0A0A0A]/98 backdrop-blur-md border-b border-[#262626] shadow-md py-2.5'
          : 'bg-[#0A0A0A] backdrop-blur-sm border-b border-[#262626] py-3 sm:py-3.5'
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
            src="/assets/aistudio/Gold_Minimalist_Skyscraper_Town_Logo_Design_a24936cf.png"
            alt="Royal Skyline Global Logo"
            className="h-8 sm:h-10 lg:h-11 w-auto object-contain shrink-0 mix-blend-screen group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-sm sm:text-lg lg:text-xl font-bold tracking-tight text-white truncate font-display">
              ROYAL <span className="font-light text-neutral-400">SKYLINE</span>
            </span>
            <span className="hidden sm:block text-[9px] sm:text-[10px] tracking-widest text-neutral-400 uppercase font-semibold truncate">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label={t.navAriaLabel}
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-neutral-300"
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
                    ? 'text-white font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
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
              className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs font-medium text-white bg-[#171717] hover:bg-[#262626] border border-[#333333] rounded-md transition-colors flex items-center gap-1 sm:gap-1.5 whitespace-nowrap cursor-pointer shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
              <span className="font-medium text-xs">
                {currentRegion.languageName}
              </span>
              <ChevronDown
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-neutral-400 transition-transform duration-200 ${
                  regionMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {regionMenuOpen && (
              <div
                role="menu"
                aria-label={t.regionSelectorLabel}
                className="absolute end-0 mt-2 w-44 max-w-[calc(100vw-1.5rem)] bg-[#111111] border border-[#2E2E2E] rounded-xl shadow-2xl py-1.5 z-50 text-start"
              >
                <div className="px-3.5 py-2 border-b border-[#262626]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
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
                            ? 'bg-white/15 text-white font-semibold'
                            : 'text-neutral-300 hover:bg-[#1F1F1F] hover:text-white'
                        }`}
                      >
                        <span className="truncate">{region.languageName}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenDossier}
            className="hidden md:flex px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] bg-white hover:bg-neutral-200 rounded-md transition-all shadow-xs hover:shadow-sm whitespace-nowrap shrink-0 items-center gap-1.5 cursor-pointer"
          >
            <span>{t.navDossierCta}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#0A0A0A]" />
          </button>

          {/* Mobile/Tablet menu hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 text-white hover:text-white rounded-md hover:bg-[#262626] focus:outline-none cursor-pointer"
            aria-label={t.mobileMenuAriaLabel}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-t border-[#262626] border-b border-b-[#262626] px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[calc(100vh-3.75rem)] overflow-y-auto">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(item.id, e)}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`block text-start px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activePage === item.id
                    ? 'bg-white text-[#0A0A0A] font-semibold'
                    : 'text-neutral-300 hover:bg-[#171717] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Region / Language Quick Grid */}
          <div className="pt-3 border-t border-[#262626] space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 px-1 block">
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
                        ? 'bg-white text-[#0A0A0A] border-white font-semibold'
                        : 'bg-[#171717] text-neutral-200 border-[#333333] hover:bg-[#262626]'
                    }`}
                  >
                    <span className="truncate">{region.languageName}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#0A0A0A] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#262626] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDossier();
              }}
              className="w-full py-3 px-4 text-center text-xs font-semibold text-[#0A0A0A] bg-white hover:bg-neutral-200 rounded-md transition-colors cursor-pointer shadow-xs"
            >
              {t.navMobileDossierCta}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contacte');
              }}
              className="w-full py-2.5 px-4 text-center text-xs font-medium text-white bg-[#171717] border border-[#333333] rounded-md hover:bg-[#262626] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-neutral-300" />
              <span>{t.navMobileContactCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
