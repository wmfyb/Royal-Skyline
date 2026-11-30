import React, { useState } from 'react';
import {
  ArrowRight,
  FileText,
  Globe2,
  ShieldCheck,
  Sparkles,
  Building2,
  Check,
  ArrowUpRight,
  BookOpen,
} from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData.ts';
import { City, Locale, PageRoute, Project } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { getLocalizedBlogPosts, getLocalizedProjects } from '../i18n/localizedContent.ts';

interface HeroSectionProps {
  locale: Locale;
  onExploreCatalog: (city?: City) => void;
  onSelectProject: (project: Project) => void;
  onRequestDossier: () => void;
  onNavigatePage: (page: PageRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  onExploreCatalog,
  onSelectProject,
  onRequestDossier,
  onNavigatePage,
}) => {
  const t = TRANSLATIONS[locale];
  const localizedProjects = getLocalizedProjects(locale);
  const localizedBlogPosts = getLocalizedBlogPosts(locale);

  const featuredCandidates = [localizedProjects[0], localizedProjects[1], localizedProjects[2]];
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const spotlightProject = featuredCandidates[spotlightIndex] ?? localizedProjects[0];

  const cityHighlights: { city: City; subtitle: string; towersCount: number; maxHeight: string }[] = [
    {
      city: 'Dubai',
      subtitle: t.hero.citySubtitles.Dubai,
      towersCount: localizedProjects.filter((p) => p.city === 'Dubai').length,
      maxHeight: '456 m',
    },
    {
      city: 'Miami',
      subtitle: t.hero.citySubtitles.Miami,
      towersCount: localizedProjects.filter((p) => p.city === 'Miami').length,
      maxHeight: '362 m',
    },
    {
      city: 'Tokio',
      subtitle: t.hero.citySubtitles.Tokio,
      towersCount: localizedProjects.filter((p) => p.city === 'Tokio').length,
      maxHeight: '345 m',
    },
  ];

  const leadPost = localizedBlogPosts[0];

  return (
    <section className="relative pt-28 sm:pt-32 pb-24 bg-[#F8F7F4] overflow-hidden flex-1">
      {/* Subtle minimalist grid background */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* SECTION 1: Main 2-Column Hero Split */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
            {/* Left Column (lg:col-span-7): Headline, Subtitle, Actions and Credentials */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#8F592B] tracking-wider uppercase mb-4">
                <Globe2 className="w-4 h-4 text-[#e09f65] shrink-0" />
                <span>{t.cities.Dubai}</span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span>{t.cities.Miami}</span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span>{t.cities.Tokio}</span>
                <span aria-hidden="true" className="text-stone-400">·</span>
                <span className="text-stone-600 font-normal normal-case">{t.hero.kickerSuffix}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-[#231F1C] leading-[1.12] mb-6 font-display [text-wrap:balance]">
                {t.hero.headlinePrefix}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b3723b] via-[#e09f65] to-[#965b2a]">
                  {t.hero.headlineAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-xl font-light">
                {t.hero.subtitleBefore}{' '}
                <strong className="font-semibold text-stone-800">Royal Skyline Global</strong>.{' '}
                {t.hero.subtitleAfter}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
                <button
                  onClick={() => onExploreCatalog()}
                  className="px-6 py-3.5 text-sm font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-all shadow-xs hover:shadow-sm flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>{t.hero.ctaCatalog}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onRequestDossier}
                  className="px-6 py-3.5 text-sm font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 hover:border-stone-400 rounded-md transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#8F592B]" />
                  <span>{t.hero.ctaDossier}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-stone-500 pt-3 border-t border-stone-250">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#e09f65] shrink-0" />
                  <span>{t.hero.trustEscrow}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#e09f65] shrink-0" />
                  <span>{t.hero.trustHeliport}</span>
                </div>
              </div>
            </div>

            {/* Right Column (lg:col-span-5): Crisp Skyscraper Photograph WITHOUT fade/difuminat */}
            <div className="lg:col-span-5 relative h-full flex items-center">
              <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden shadow-md border border-[#C8BCAB] bg-stone-100 group">
                <img
                  src={HERO_IMAGE}
                  alt={`Royal Skyline — ${t.cities.Dubai}, ${t.cities.Miami}, ${t.cities.Tokio}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
                />

                <div className="absolute bottom-4 right-4 z-10">
                  <div className="bg-[#231F1C]/85 backdrop-blur-md px-3.5 py-1.5 rounded-md border border-stone-700/60 text-white shadow-sm flex items-center gap-2">
                    <span className="text-[11px] font-mono text-stone-200">
                      {t.cities.Dubai} · {t.cities.Miami} · {t.cities.Tokio}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Rigor Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {t.hero.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white p-4 sm:p-6 rounded-xl border border-stone-250 shadow-xs hover:border-[#e09f65]/40 transition-all flex flex-col justify-center min-w-0"
              >
                <span className="text-xl sm:text-3xl font-bold text-[#8F592B] tracking-tight font-mono tabular-nums mb-1">
                  {stat.value}
                </span>
                <span className="text-xs text-stone-600 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: Interactive Flagship Landmark Spotlight */}
        <div className="pt-14 border-t border-stone-250">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
                {t.hero.spotlightKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display [text-wrap:balance]">
                {t.hero.spotlightTitle}
              </h2>
            </div>

            {/* Interactive City Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-stone-250 rounded-lg self-start md:self-auto shadow-xs max-w-full">
              {featuredCandidates.map((proj, idx) => (
                <button
                  key={proj.id}
                  onClick={() => setSpotlightIndex(idx)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    spotlightIndex === idx
                      ? 'bg-[#26211D] text-white font-semibold shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.cities[proj.city]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto min-h-[300px] bg-stone-100">
              <img
                src={spotlightProject.imagePath}
                alt={`${spotlightProject.name} - ${t.cities[spotlightProject.city]}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 bg-[#231F1C]/85 backdrop-blur-md px-3 py-1.5 rounded-md text-[11px] sm:text-xs text-stone-100 font-mono tabular-nums">
                {spotlightProject.heightMeters} m · {spotlightProject.floors} {t.hero.floorsLabel} ·{' '}
                {spotlightProject.completionDate}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2">
                  <span className="font-semibold text-[#8F592B] uppercase tracking-wider">
                    {t.cities[spotlightProject.city]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightProject.architect}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display mb-3">
                  {spotlightProject.name}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-light mb-5">
                  {spotlightProject.fullOverview}
                </p>

                <div className="space-y-2 mb-6 pt-4 border-t border-stone-150">
                  {spotlightProject.highlights.slice(0, 3).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                      <Check className="w-3.5 h-3.5 text-[#e09f65] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-500 block">
                    {t.hero.acquisitionRange}
                  </span>
                  <span className="text-lg font-bold text-stone-900 font-mono tabular-nums">
                    {spotlightProject.priceRange}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => onSelectProject(spotlightProject)}
                    className="px-4 py-2.5 text-xs font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{t.hero.reserveUnit}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onExploreCatalog(spotlightProject.city)}
                    className="px-4 py-2.5 text-xs font-medium text-stone-700 bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-md transition-colors cursor-pointer"
                  >
                    {t.hero.allInCity} {t.cities[spotlightProject.city]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: 4-Step Corporate Acquisition Model */}
        <div className="pt-14 border-t border-stone-250">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
                {t.hero.protocolKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display [text-wrap:balance]">
                {t.hero.protocolTitle}
              </h2>
            </div>
            <button
              onClick={() => onNavigatePage('qui-som')}
              className="text-xs font-semibold text-[#8F592B] hover:text-[#231F1C] flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{t.hero.protocolLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.hero.steps.map((item) => (
              <div
                key={item.step}
                className="bg-white p-6 rounded-xl border border-stone-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-sm font-mono font-bold text-[#8F592B] block mb-3">
                    {item.step}.
                  </span>
                  <h3 className="text-base font-bold text-stone-900 font-display mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: 3-Hub International Markets & Latest Intelligence */}
        <div className="pt-14 border-t border-stone-250">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
                {t.hero.marketsKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display">
                {t.hero.marketsTitle}
              </h2>
            </div>
            <button
              onClick={() => onNavigatePage('blog')}
              className="text-xs font-semibold text-[#8F592B] hover:text-[#231F1C] flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.hero.marketsBlogLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {cityHighlights.map((item) => (
              <button
                key={item.city}
                onClick={() => onExploreCatalog(item.city)}
                className="text-left bg-white p-6 rounded-xl border border-stone-200 hover:border-[#e09f65] hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 font-display">
                      <Building2 className="w-4 h-4 text-[#e09f65]" />
                      {t.cities[item.city]}
                    </span>
                    <span className="text-xs font-mono text-[#8F592B] font-semibold tabular-nums">
                      {t.hero.upTo} {item.maxHeight}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4 font-light">
                    {item.subtitle}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-150 flex items-center justify-between text-xs">
                  <span className="text-stone-500 font-mono">
                    {item.towersCount}{' '}
                    {item.towersCount === 1
                      ? t.hero.activeProjectSingular
                      : t.hero.activeProjectPlural}
                  </span>
                  <span className="font-semibold text-[#8F592B] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    <span>{t.hero.viewCatalog}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Executive Advisory CTA Banner */}
          <div className="bg-[#231F1C] text-white rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#e09f65] block">
                {t.hero.intelligenceLabel}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display">{leadPost.title}</h3>
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                {leadPost.excerpt}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => onNavigatePage('blog')}
                className="px-5 py-3 text-xs font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-colors cursor-pointer text-center"
              >
                {t.hero.goToBlog}
              </button>
              <button
                onClick={() => onNavigatePage('contacte')}
                className="px-5 py-3 text-xs font-medium text-stone-200 border border-stone-600 hover:bg-stone-800 rounded-md transition-colors cursor-pointer text-center"
              >
                {t.hero.requestMeeting}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
