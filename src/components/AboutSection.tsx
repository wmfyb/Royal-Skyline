import React from 'react';
import { Compass, ShieldCheck, Zap, Globe, Users, ArrowRight, Award, Building2 } from 'lucide-react';
import { Locale, PageRoute } from '../types/index.ts';
import { ABOUT_IMAGES } from '../data/mockData.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';

interface AboutSectionProps {
  locale: Locale;
  onNavigate?: (page: PageRoute) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ locale, onNavigate }) => {
  const t = TRANSLATIONS[locale].about;
  const pillarIcons = [Zap, Globe, ShieldCheck];

  return (
    <section className="pt-28 sm:pt-32 pb-24 bg-[#F8F7F4] flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header + Executive Studio Showcase Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8F592B] mb-2">
              <Compass className="w-3.5 h-3.5 text-[#e09f65]" />
              <span>{t.kicker}</span>
              <span aria-hidden="true" className="text-stone-400">·</span>
              <span className="text-stone-600 normal-case font-normal">{t.kickerSub}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight font-display [text-wrap:balance]">
              {t.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed font-light">
              <strong className="font-semibold text-stone-800">Royal Skyline Global</strong>{' '}
              {t.introAfter}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-stone-600 pt-4 border-t border-stone-250">
              <span className="flex items-center gap-1.5 font-medium">
                <Award className="w-4 h-4 text-[#e09f65]" />
                {t.badgeAwards}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Building2 className="w-4 h-4 text-[#e09f65]" />
                {t.badgeEngineers}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#C8BCAB] shadow-md bg-stone-100 aspect-[16/9]">
              <img
                src={ABOUT_IMAGES.studio}
                alt="Royal Skyline Global Executive Architecture Studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 3 Core Strategic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? Zap;
            return (
              <div
                key={pillar.title}
                className="bg-white p-7 rounded-xl border border-stone-200 shadow-xs hover:border-[#e09f65]/50 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#f6eee4] border border-[#e09f65]/30 text-[#8F592B] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-stone-900 mb-2 font-display">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Structural Engineering Photography + Corporate Timeline Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-4">
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-[#C8BCAB] shadow-sm bg-stone-100 aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]">
              <img
                src={ABOUT_IMAGES.facade}
                alt="Royal Skyline Titanium Diagrid Engineering"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
                {t.timelineKicker}
              </span>
              <h2 className="text-2xl font-bold text-stone-900 font-display mb-6">
                {t.timelineTitle}
              </h2>

              <div className="divide-y divide-stone-150">
                {t.milestones.map((m) => (
                  <div
                    key={m.year}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                  >
                    <span className="text-base font-bold font-mono tabular-nums text-[#8F592B] shrink-0 w-16">
                      {m.year}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-stone-900 mb-1">{m.title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed font-light">{m.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Executive Territorial Leadership */}
        <div className="pt-4">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
              {t.leadershipKicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display">
              {t.leadershipTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.leadership.map((leader) => (
              <div key={leader.name} className="bg-white p-6 rounded-xl border border-stone-200 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#f6eee4] border border-[#e09f65]/40 text-[#8F592B] font-bold font-mono flex items-center justify-center mb-4">
                  {leader.name.charAt(0)}
                </div>
                <h3 className="text-base font-bold text-stone-900 font-display">{leader.name}</h3>
                <p className="text-xs text-[#8F592B] font-medium mb-3">{leader.role}</p>
                <p className="text-xs text-stone-600 leading-relaxed font-light">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Global Cities Strategic Footprint */}
        <div className="bg-white p-5 sm:p-8 rounded-2xl border border-stone-200 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs text-[#8F592B] font-semibold tracking-wider uppercase">
              <Users className="w-4 h-4 text-[#e09f65]" />
              <span>{t.footprintKicker}</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900 font-display">{t.footprintTitle}</h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
              {t.footprintBody}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 text-center border-t lg:border-t-0 lg:border-l border-stone-200 pt-6 lg:pt-0 lg:pl-8 w-full lg:w-auto">
            <div className="min-w-0">
              <span className="block text-lg sm:text-2xl font-bold text-stone-900 font-mono tabular-nums">
                2014
              </span>
              <span className="text-[10px] sm:text-[11px] text-stone-500 uppercase tracking-wider font-medium">
                {t.statFounded}
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-lg sm:text-2xl font-bold text-[#8F592B] font-mono tabular-nums">
                1.840 m
              </span>
              <span className="text-[10px] sm:text-[11px] text-stone-500 uppercase tracking-wider font-medium">
                {t.statHeight}
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-lg sm:text-2xl font-bold text-stone-900 font-mono tabular-nums">
                100%
              </span>
              <span className="text-[10px] sm:text-[11px] text-stone-500 uppercase tracking-wider font-medium">
                {t.statEscrow}
              </span>
            </div>
          </div>
        </div>

        {/* Page Actions */}
        {onNavigate && (
          <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
            <button
              onClick={() => onNavigate('cataleg')}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>{t.ctaCatalog}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('contacte')}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.ctaContact}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
