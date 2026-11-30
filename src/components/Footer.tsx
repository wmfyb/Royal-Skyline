import React from 'react';
import { Globe, Shield, ArrowUp, GraduationCap } from 'lucide-react';
import { LegalDocType, Locale, PageRoute } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { APP_UPDATED_DATE, APP_VERSION } from '../config/appInfo.ts';

interface FooterProps {
  locale: Locale;
  onOpenLegal: (type: LegalDocType) => void;
  onNavigate: (page: PageRoute) => void;
}

const ROUTE_PATHS: Record<PageRoute, string> = {
  inici: '/',
  cataleg: '/cataleg',
  'qui-som': '/qui-som',
  blog: '/blog',
  contacte: '/contacte',
  tracking: '/tracking',
};

export const Footer: React.FC<FooterProps> = ({ locale, onOpenLegal, onNavigate }) => {
  const t = TRANSLATIONS[locale];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (page: PageRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#DDD4C5] text-[#4F463E] border-t border-[#C8BCAB] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#C8BCAB]">
          {/* Brand & Corporate Summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Gold_Minimalist_Skyscraper_Town_Logo_Design__1__e130f20f.webp"
                alt="Royal Skyline Global Logo"
                className="h-10 w-auto object-contain rounded"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold text-[#231F1C] tracking-tight font-display">
                  ROYAL <span className="font-light text-[#574E45]">SKYLINE GLOBAL</span>
                </span>
                <span className="text-[10px] tracking-widest text-[#8F592B] uppercase font-medium">
                  {t.brandSubtitle}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#544B42] leading-relaxed max-w-sm font-light">
              {t.footer.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6358] pt-1 font-mono">
              <Globe className="w-3.5 h-3.5 text-[#8F592B] shrink-0" />
              <span>
                DIFC {t.cities.Dubai} · Brickell {t.cities.Miami} · Roppongi {t.cities.Tokio}
              </span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#231F1C] block">
              {t.footer.navTitle}
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={ROUTE_PATHS.inici}
                  onClick={(e) => handleNavClick('inici', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navHome}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.cataleg}
                  onClick={(e) => handleNavClick('cataleg', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navCatalog}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS['qui-som']}
                  onClick={(e) => handleNavClick('qui-som', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navAbout}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.blog}
                  onClick={(e) => handleNavClick('blog', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navBlog}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.tracking}
                  onClick={(e) => handleNavClick('tracking', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navTracking}
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_PATHS.contacte}
                  onClick={(e) => handleNavClick('contacte', e)}
                  className="hover:text-[#1F1C19] transition-colors cursor-pointer text-left block"
                >
                  {t.footer.navContact}
                </a>
              </li>
            </ul>
          </div>

          {/* Portfolio Hubs */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#231F1C] block">
              {t.footer.hubsTitle}
            </span>
            <ul className="space-y-2 text-xs text-[#544B42]">
              <li>
                <strong className="text-[#231F1C] font-medium block">{t.cities.Dubai}</strong>
                Level 54, Burj Daman, DIFC
              </li>
              <li>
                <strong className="text-[#231F1C] font-medium block">{t.cities.Miami}</strong>
                801 Brickell Ave, Suite 2200
              </li>
              <li>
                <strong className="text-[#231F1C] font-medium block">{t.cities.Tokio}</strong>
                Roppongi Hills Mori Tower, 45F
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#231F1C] block flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#8F592B]" />
              <span>{t.footer.legalTitle}</span>
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-[#1F1C19] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalTerms}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#1F1C19] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalPrivacy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  className="hover:text-[#1F1C19] transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalCookies}
                </button>
              </li>
            </ul>
            <p className="text-[11px] text-[#6E6358] pt-2 leading-relaxed">
              {t.footer.escrowNote}
            </p>
          </div>
        </div>

        {/* Educational / Academic Purpose Disclaimer */}
        <div className="mt-6 px-4 py-3 rounded-lg bg-[#D3C7B4]/70 border border-[#C2B49F] flex items-start sm:items-center gap-2.5 text-xs text-[#3B342E]">
          <GraduationCap className="w-4 h-4 text-[#8F592B] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed font-normal">
            {t.footer.educationalDisclaimer}
          </p>
        </div>

        {/* Bottom Bar: Copyright, Build Date/Version, and Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6358]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-center sm:text-start">
            <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
            <span aria-hidden="true" className="text-[#B8AA95]">·</span>
            <span className="font-mono text-[11px] text-[#544B42]">
              {APP_UPDATED_DATE} · {t.footer.versionLabel} {APP_VERSION}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#231F1C] transition-colors cursor-pointer"
            >
              {t.footer.legalTermsShort}
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#231F1C] transition-colors cursor-pointer"
            >
              {t.footer.legalPrivacyShort}
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#231F1C] transition-colors cursor-pointer"
            >
              {t.footer.legalCookiesShort}
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#8F592B] hover:text-[#1F1C19] transition-colors cursor-pointer font-medium"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
