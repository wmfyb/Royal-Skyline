import React, { useState, useEffect } from 'react';
import { Project, City, Locale } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { getLocalizedProjects } from '../i18n/localizedContent.ts';
import { Building, Compass, Check, ArrowUpRight, Info } from 'lucide-react';

interface CatalogSectionProps {
  locale: Locale;
  onSelectProject: (project: Project) => void;
  onOpenSpecs: (project: Project) => void;
  initialCity?: 'All' | City;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  locale,
  onSelectProject,
  onOpenSpecs,
  initialCity = 'All',
}) => {
  const [selectedCity, setSelectedCity] = useState<'All' | City>(initialCity);
  const t = TRANSLATIONS[locale];
  const localizedProjects = getLocalizedProjects(locale);
  const totalAvailableUnits = localizedProjects.reduce((acc, p) => acc + p.availableUnits, 0);

  useEffect(() => {
    setSelectedCity(initialCity);
  }, [initialCity]);

  const filteredProjects =
    selectedCity === 'All'
      ? localizedProjects
      : localizedProjects.filter((p) => p.city === selectedCity);

  return (
    <section className="pt-28 sm:pt-32 pb-24 bg-white flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
              <Building className="w-3.5 h-3.5 text-[#111111]" />
              <span>{t.catalog.kicker}</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="text-neutral-500 normal-case font-normal">{t.catalog.kickerCount}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight font-display [text-wrap:balance]">
              {t.catalog.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl font-light">
              {t.catalog.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs (2x2 clean grid on mobile to prevent right overflow, single row on sm+) */}
          <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-1.5 p-1 bg-neutral-100 border border-neutral-200 rounded-lg w-full sm:w-fit shrink-0 shadow-xs">
            <button
              onClick={() => setSelectedCity('All')}
              className={`min-w-0 px-2.5 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium leading-tight rounded-md transition-all text-center cursor-pointer sm:whitespace-nowrap ${
                selectedCity === 'All'
                  ? 'bg-[#111111] text-white font-semibold shadow-xs'
                  : 'text-neutral-600 hover:text-[#111111]'
              }`}
            >
              {t.catalog.allAssets} ({localizedProjects.length})
            </button>
            {(['Dubai', 'Miami', 'Tokio'] as City[]).map((city) => {
              const count = localizedProjects.filter((p) => p.city === city).length;
              return (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`min-w-0 px-2.5 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium leading-tight rounded-md transition-all text-center cursor-pointer sm:whitespace-nowrap ${
                    selectedCity === city
                      ? 'bg-[#111111] text-white font-semibold shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {t.cities[city]} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Detailed Skyscraper Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {filteredProjects.map((project, index) => {
            const isFeatured = index === 0 && selectedCity === 'All';

            return (
              <article
                key={project.id}
                className={`bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#111111] transition-all duration-300 hover:shadow-lg shadow-xs group ${
                  isFeatured ? 'lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                {/* Visual Media with 4:3 Ratio or Split Left on Featured */}
                <div
                  className={`relative overflow-hidden bg-neutral-100 ${
                    isFeatured
                      ? 'lg:w-1/2 aspect-[16/10] lg:aspect-auto min-h-[280px] lg:min-h-full'
                      : 'aspect-[4/3] w-full'
                  }`}
                >
                  <img
                    src={project.imagePath}
                    alt={`${project.name} - ${t.cities[project.city]}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 pointer-events-none" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="font-semibold tracking-wider uppercase text-[11px] bg-[#0A0A0A]/90 backdrop-blur-md px-2.5 py-1 rounded text-white border border-white/15">
                      {t.cities[project.city]}
                    </span>
                    <span className="bg-[#0A0A0A]/90 backdrop-blur-md px-2.5 py-1 rounded text-neutral-200 border border-white/15 font-mono tabular-nums text-[11px]">
                      {project.status}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 text-xs text-neutral-200 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-mono tabular-nums text-white font-medium">
                      {project.heightMeters} {t.catalog.heightUnit}
                    </span>
                    <span aria-hidden="true" className="text-neutral-400">·</span>
                    <span className="font-mono tabular-nums">
                      {project.floors} {t.catalog.floorsUnit}
                    </span>
                    <span aria-hidden="true" className="text-neutral-400">·</span>
                    <span>{project.completionDate}</span>
                  </div>
                </div>

                {/* Card Content & Specifications */}
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                    isFeatured ? 'lg:w-1/2' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-2">
                      <span>{project.architect}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#111111] font-medium">{project.certification}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight mb-2 font-display group-hover:text-neutral-600 transition-colors">
                      {project.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 mb-4 line-clamp-3 leading-relaxed font-light">
                      {project.description}
                    </p>

                    <div className="space-y-1.5 mb-6 pt-3 border-t border-neutral-200">
                      {project.highlights.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                          <Check className="w-3.5 h-3.5 text-[#111111] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action Strip */}
                  <div className="pt-4 border-t border-neutral-200">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3 bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                      <div className="min-w-0">
                        <span className="text-[11px] uppercase tracking-wider text-neutral-500 block font-medium">
                          {t.catalog.unitAcquisition}
                        </span>
                        <span className="text-sm sm:text-lg font-bold text-[#111111] font-mono tabular-nums">
                          {t.catalog.from} {project.priceRange.split('–')[0].trim()}
                        </span>
                      </div>
                      <div className="sm:text-right min-w-0">
                        <span className="text-[11px] uppercase tracking-wider text-neutral-500 block font-medium">
                          {t.catalog.fiduciaryTicket}
                        </span>
                        <span className="text-xs font-semibold text-[#111111] font-mono tabular-nums">
                          {t.catalog.from} {project.fractionalStartingPrice}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="w-full py-2.5 px-3 text-xs font-semibold text-white bg-[#111111] hover:bg-neutral-800 rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <span>{t.catalog.reserveUnit}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </button>

                      <button
                        onClick={() => onOpenSpecs(project)}
                        className="w-full py-2.5 px-3 text-xs font-semibold text-[#111111] bg-white hover:bg-neutral-100 border border-neutral-300 rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                        <span>{t.catalog.specsAndPlans}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Global Assurance Banner */}
        <div className="mt-12 p-6 bg-neutral-50 border border-neutral-200 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#111111] text-white flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111111]">{t.catalog.assuranceTitle}</h4>
              <p className="text-xs text-neutral-600">{t.catalog.assuranceBody}</p>
            </div>
          </div>
          <div className="text-xs text-[#111111] sm:whitespace-nowrap bg-white px-3 py-2 rounded-lg border border-neutral-200 self-start md:self-auto max-w-full">
            <span className="font-semibold text-[#111111] font-mono tabular-nums">
              {totalAvailableUnits}
            </span>{' '}
            {t.catalog.availableUnitsSuffix}
          </div>
        </div>

        {/* Technical Comparison Matrix of All 5 Towers */}
        {(() => {
          const maxTowerHeight = Math.max(...localizedProjects.map((p) => p.heightMeters), 1);
          return (
            <div className="mt-14 bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="px-6 py-5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 block">
                    {t.catalog.tableKicker}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111111] font-display">
                    {t.catalog.tableTitle}
                  </h2>
                </div>
                <span className="text-xs text-neutral-500 font-mono">{t.catalog.tableAudited}</span>
              </div>

              {/* Visual Skyline Elevation Comparison Strip */}
              <div className="px-4 sm:px-6 py-6 bg-neutral-50 border-b border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-5">
                  <span className="text-xs font-semibold text-[#111111]">
                    {t.catalog.skylineChartTitle}
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    {t.catalog.skylineMaxNote}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end h-44 sm:h-52 pt-4 border-b border-neutral-300">
                  {localizedProjects.map((proj) => {
                    const barHeightPct = Math.max(
                      32,
                      Math.round((proj.heightMeters / maxTowerHeight) * 100)
                    );
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenSpecs(proj)}
                        className="group h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer focus:outline-none min-w-0"
                        title={`${proj.name} · ${proj.heightMeters} m`}
                      >
                        <span className="text-[10px] sm:text-xs font-mono font-bold text-[#111111] tabular-nums">
                          {proj.heightMeters}m
                        </span>
                        <div
                          className="w-full max-w-[54px] rounded-t-md bg-[#111111] group-hover:bg-neutral-700 transition-all duration-300 relative overflow-hidden border border-[#111111] shadow-xs flex flex-col justify-between p-1"
                          style={{ height: `${barHeightPct}%` }}
                        >
                          <div className="h-1 w-full bg-white/80 group-hover:bg-white rounded-full transition-colors" />
                          <span className="text-[9px] font-mono text-white text-center hidden sm:block">
                            {proj.floors}{t.catalog.floorsShort}
                          </span>
                        </div>
                        <div className="w-full text-center pb-2 min-w-0">
                          <span className="block text-[10px] sm:text-xs font-semibold text-[#111111] truncate group-hover:text-neutral-600 transition-colors">
                            {proj.name.split(' ')[0]}
                          </span>
                          <span className="block text-[9px] sm:text-[10px] text-neutral-500 truncate">
                            {t.cities[proj.city]}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-start border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                      <th className="py-3.5 px-5">{t.catalog.colProject}</th>
                      <th className="py-3.5 px-4">{t.catalog.colCity}</th>
                      <th className="py-3.5 px-4">{t.catalog.colHeightFloors}</th>
                      <th className="py-3.5 px-4">{t.catalog.colDelivery}</th>
                      <th className="py-3.5 px-4">{t.catalog.colFrom}</th>
                      <th className="py-3.5 px-4">{t.catalog.colTicket}</th>
                      <th className="py-3.5 px-5 text-end">{t.catalog.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-xs">
                    {localizedProjects.map((proj) => {
                      const rowBarWidth = Math.round((proj.heightMeters / maxTowerHeight) * 100);
                      return (
                        <tr key={proj.id} className="hover:bg-neutral-50 transition-colors">
                          <td className="py-3 px-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={proj.imagePath}
                                alt={proj.name}
                                referrerPolicy="no-referrer"
                                className="w-10 h-10 rounded-lg object-cover border border-neutral-200 shrink-0"
                                loading="lazy"
                              />
                              <div>
                                <span className="font-semibold text-[#111111] block">
                                  {proj.name}
                                </span>
                                <span className="text-[10px] text-neutral-500">
                                  {proj.certification}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-neutral-700">{t.cities[proj.city]}</td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-neutral-800">
                            <div>
                              {proj.heightMeters} m · {proj.floors} {t.catalog.floorsShort}
                            </div>
                            <div className="mt-1 h-1 w-24 bg-neutral-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#111111] rounded-full"
                                style={{ width: `${rowBarWidth}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-neutral-600">
                            {proj.completionDate}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#111111]">
                            {proj.priceRange.split('–')[0].trim()}
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-[#111111] font-semibold">
                            {proj.fractionalStartingPrice}
                          </td>
                          <td className="py-3.5 px-5 text-end">
                            <button
                              onClick={() => onOpenSpecs(proj)}
                              className="text-xs font-semibold text-[#111111] hover:text-neutral-600 cursor-pointer whitespace-nowrap"
                            >
                              {t.catalog.viewSpecsLink}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* 3 Complementary Corporate Services */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.catalog.services.map((service) => (
            <div key={service.label} className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 shadow-xs">
              <span className="text-xs font-mono font-bold text-[#111111] block mb-2">
                {service.label}
              </span>
              <h3 className="text-base font-bold text-[#111111] font-display mb-2">
                {service.title}
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
