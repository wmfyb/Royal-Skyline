import React, { useState, useEffect } from 'react';
import { Locale, Project } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import {
  X,
  CheckCircle2,
  Shield,
  ShieldCheck,
  Download,
  ArrowRight,
  Building,
  Building2,
  Award,
  Ruler,
  Layers,
  Calendar,
  Sparkles,
  FileText,
  Maximize2,
  KeyRound,
  AlertCircle,
  Loader2,
} from 'lucide-react';

interface ProjectModalProps {
  locale: Locale;
  project: Project | null;
  mode: 'reserve' | 'specs';
  onClose: () => void;
}

const parseAreaNumeric = (areaStr: string): number => {
  const match = areaStr.replace(/,/g, '').match(/\d+/);
  return match ? parseInt(match[0], 10) : 250;
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  locale,
  project,
  mode,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'specs' | 'reserve'>(mode);
  const [selectedTypologyIndex, setSelectedTypologyIndex] = useState<number>(0);
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    comments: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [reservationRef, setReservationRef] = useState('');

  useEffect(() => {
    setActiveTab(mode);
    setSelectedTypologyIndex(0);
    setSubmitted(false);
    setSubmitError(null);
  }, [project?.id, mode]);

  if (!project) return null;

  const t = TRANSLATIONS[locale];
  const m = t.modals;
  const selectedTypology = project.typologies[selectedTypologyIndex] ?? project.typologies[0];
  const depositAmount = Math.round(selectedTypology.priceNumeric * 0.05);

  const areaValues = project.typologies.map((typ) => parseAreaNumeric(typ.area));
  const maxArea = Math.max(...areaValues, 1);
  const heightRatio = Math.min(100, Math.round((project.heightMeters / 500) * 100));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;

    const ref = `ROYAL-${project.city.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mnpdyyal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Royal Skyline - Sol·licitud de Reserva: ${project.name} [${ref}]`,
          formType: 'Reserva d’Unitat / Dossier',
          reference: ref,
          project: project.name,
          city: project.city,
          typology: selectedTypology.name,
          area: selectedTypology.area,
          assetPrice: selectedTypology.price,
          escrowDeposit5Pct: `${depositAmount.toLocaleString('en-US')} €`,
          fullName: formData.fullName.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          comments: formData.comments.trim(),
          locale,
        }),
      });

      if (!response.ok) {
        throw new Error('Formspree error');
      }

      setReservationRef(ref);
      setSubmitted(true);
    } catch {
      setSubmitError(m.reservationError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadDossier = () => {
    const textContent = `=====================================================
${m.dossierHeading}
=====================================================
${m.dossierProjectLabel}: ${project.name}
${m.dossierCityLabel}: ${t.cities[project.city]}
${m.architectLabel} ${project.architect}
${m.dossierCertLabel}: ${project.certification}
${m.dossierHeightLabel}: ${project.heightMeters} ${m.metersUnit} (${project.floors} ${m.floorsUnit})
${m.deliveryLabel} ${project.completionDate}

${m.dossierUnitSection}:
${m.dossierTypologyLabel}: ${selectedTypology.name}
${m.dossierAreaLabel}: ${selectedTypology.area}
${m.dossierLayoutLabel}: ${selectedTypology.bedrooms}
${m.dossierPriceLabel}: ${selectedTypology.price}
${m.depositLabel} ${depositAmount.toLocaleString('en-US')} €

${m.dossierHighlightsSection}:
${project.highlights.map((h) => `- ${h}`).join('\n')}

${m.dossierAmenitiesSection}:
${project.amenities.map((a) => `- ${a}`).join('\n')}

${m.escrowNotice}
Royal Skyline Global S.L. · DIFC ${t.cities.Dubai} · Brickell ${t.cities.Miami} · Roppongi ${t.cities.Tokio}
=====================================================`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RoyalSkyline_Dossier_${project.id}_${locale}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white border border-neutral-200 rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl text-[#111111] flex flex-col">
        {/* Sticky Header & Visual Mode Switcher */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-neutral-200 z-20">
          <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111] font-semibold uppercase tracking-wider">
                <span>{t.cities[project.city]}</span>
                <span aria-hidden="true" className="text-neutral-300">·</span>
                <span className="text-neutral-500 normal-case font-mono tabular-nums font-normal">
                  {project.heightMeters} {m.metersUnit} · {project.floors} {m.floorsUnit}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#111111] font-display truncate">
                {project.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-[#111111] rounded-lg hover:bg-neutral-100 transition-colors focus:outline-none cursor-pointer shrink-0"
              aria-label={m.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!submitted && (
            <div className="px-4 sm:px-6 pb-3 flex items-center gap-2">
              <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto bg-neutral-100 p-1 rounded-lg border border-neutral-200 gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className={`px-3 sm:px-4 py-1.5 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'specs'
                      ? 'bg-[#111111] text-white font-semibold shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{m.tabSpecs}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reserve')}
                  className={`px-3 sm:px-4 py-1.5 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'reserve'
                      ? 'bg-[#111111] text-white font-semibold shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{m.tabReserve}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6 flex-1">
          {submitted ? (
            <div className="py-8 text-center max-w-lg mx-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#111111] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#111111] font-display mb-2">
                  {m.reservationSuccessTitle}
                </h4>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {m.reservationSuccessDesc1}{' '}
                  <strong className="text-[#111111]">{selectedTypology.name}</strong>{' '}
                  {m.reservationSuccessDesc2}{' '}
                  <strong className="text-[#111111]">{project.name}</strong>{' '}
                  {m.reservationSuccessDesc3}
                </p>
              </div>

              {/* Booking Summary Card */}
              <div className="bg-neutral-50 p-5 rounded-xl border border-neutral-200 text-start space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-neutral-200 gap-2">
                  <span className="text-neutral-500">{m.fiduciaryRef}</span>
                  <span className="font-mono text-[#111111] font-bold">{reservationRef}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 gap-2">
                  <span className="text-neutral-500">{m.applicantLabel}</span>
                  <span className="text-[#111111] font-medium">{formData.fullName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 gap-2">
                  <span className="text-neutral-500">{m.unitSurfaceLabel}</span>
                  <span className="text-[#111111] font-mono text-end">
                    {selectedTypology.name} ({selectedTypology.area})
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 gap-2">
                  <span className="text-neutral-500">{m.acquisitionPriceLabel}</span>
                  <span className="text-[#111111] font-mono font-semibold">
                    {selectedTypology.price}
                  </span>
                </div>
                <div className="flex justify-between py-1 gap-2">
                  <span className="text-neutral-500">{m.blockingDepositLabel}</span>
                  <span className="text-[#111111] font-mono font-bold">
                    {depositAmount.toLocaleString('en-US')} €
                  </span>
                </div>
              </div>

              <p className="text-xs text-neutral-500">{m.directorContactNote}</p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleDownloadDossier}
                  className="w-full py-3 px-4 bg-white hover:bg-neutral-100 text-[#111111] text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer border border-neutral-300"
                >
                  <Download className="w-4 h-4 text-[#111111]" />
                  <span>{m.downloadCertBtn}</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3 px-4 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  {m.closeBackBtn}
                </button>
              </div>
            </div>
          ) : activeTab === 'specs' ? (
            /* VISUAL ARCHITECTURAL TECHNICAL SHEET VIEW */
            <div className="space-y-6">
              {/* Visual Hero Architectural Frame */}
              <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden border border-neutral-200 bg-[#0A0A0A]">
                <img
                  src={project.imagePath}
                  alt={project.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35" />

                <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#0A0A0A]/90 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider text-white border border-white/15">
                    {project.certification}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#0A0A0A]/90 backdrop-blur-md text-[11px] font-mono text-neutral-200 border border-white/15">
                    {project.status}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-neutral-300">
                      {m.architectLabel} <strong className="text-white">{project.architect}</strong>
                    </p>
                    <h4 className="text-xl sm:text-2xl font-bold font-display leading-tight text-white">
                      {project.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums bg-[#0A0A0A]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 self-start sm:self-auto">
                    <span className="text-white font-bold">{project.heightMeters} m</span>
                    <span className="text-neutral-500">|</span>
                    <span>{project.floors} {m.floorsUnit}</span>
                  </div>
                </div>
              </div>

              {/* 4-Card Architectural KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-neutral-500">
                    <span className="text-[11px] font-semibold uppercase tracking-wider">{m.kpiHeight}</span>
                    <Ruler className="w-4 h-4 text-[#111111]" />
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-bold text-[#111111] font-mono tabular-nums">
                      {project.heightMeters} m
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#111111] rounded-full transition-all duration-500"
                        style={{ width: `${heightRatio}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-neutral-500">
                    <span className="text-[11px] font-semibold uppercase tracking-wider">{m.kpiFloors}</span>
                    <Layers className="w-4 h-4 text-[#111111]" />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-[#111111] font-mono tabular-nums">
                    {project.floors} <span className="text-xs font-normal text-neutral-500">{m.floorsUnit}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-neutral-500">
                    <span className="text-[11px] font-semibold uppercase tracking-wider">{m.kpiUnits}</span>
                    <Building2 className="w-4 h-4 text-[#111111]" />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-[#111111] font-mono tabular-nums">
                    {project.availableUnits} <span className="text-xs font-normal text-neutral-500">{m.unitsFree}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-neutral-500">
                    <span className="text-[11px] font-semibold uppercase tracking-wider">{m.kpiCompletion}</span>
                    <Calendar className="w-4 h-4 text-[#111111]" />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-[#111111] font-mono tabular-nums">
                    {project.completionDate}
                  </div>
                </div>
              </div>

              {/* Architectural Overview Strip */}
              <div className="p-4 sm:p-5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111111] flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#111111]" />
                    <span>{m.overviewTitle}</span>
                  </h4>
                  <span className="text-xs font-mono text-[#111111] font-semibold">
                    {project.priceRange}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
                  {project.fullOverview}
                </p>
              </div>

              {/* Interactive Vertical Tower Elevation & Typology Visualizer */}
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 overflow-hidden">
                <div className="px-4 sm:px-5 py-3.5 bg-[#0A0A0A] border-b border-[#262626] flex flex-wrap items-center justify-between gap-2 text-white">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-white" />
                    <span>{m.elevationMapTitle}</span>
                  </h4>
                  <span className="text-[11px] font-mono text-neutral-400">
                    {project.heightMeters} m · {project.typologies.length} {m.tiersUnit}
                  </span>
                </div>

                <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  {/* Left: Visual Interactive Tower Silhouette Stack (top-to-bottom pinnacle -> mid) */}
                  <div className="md:col-span-5 flex flex-col justify-end items-center bg-white border border-neutral-200 rounded-xl p-4">
                    {/* Architectural Spire Tip */}
                    <div className="flex flex-col items-center mb-1">
                      <div className="w-0.5 h-4 bg-[#111111]" />
                      <div className="w-6 h-1.5 bg-[#111111] rounded-t-sm" />
                    </div>

                    <div className="w-full space-y-1.5 flex flex-col items-center">
                      {[...project.typologies]
                        .map((typ, originalIndex) => ({ typ, originalIndex }))
                        .reverse()
                        .map(({ typ, originalIndex }) => {
                          const isSelected = selectedTypologyIndex === originalIndex;
                          // Tapered skyscraper widths: top crown narrower (76%), upper (88%), mid sky (100%)
                          const widthClass =
                            originalIndex === 2
                              ? 'w-[76%]'
                              : originalIndex === 1
                              ? 'w-[88%]'
                              : 'w-full';

                          return (
                            <button
                              key={typ.name}
                              type="button"
                              onClick={() => setSelectedTypologyIndex(originalIndex)}
                              className={`${widthClass} text-start p-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                isSelected
                                  ? 'bg-[#111111] text-white border-[#111111] shadow-sm'
                                  : 'bg-neutral-50 text-[#111111] border-neutral-200 hover:bg-neutral-100 hover:border-[#111111]'
                              }`}
                            >
                              <div className="min-w-0">
                                <span
                                  className={`text-[10px] font-mono uppercase tracking-wider block ${
                                    isSelected ? 'text-neutral-300' : 'text-neutral-500'
                                  }`}
                                >
                                  0{originalIndex + 1}
                                </span>
                                <span className="text-xs font-semibold truncate block">
                                  {typ.name}
                                </span>
                              </div>
                              <span
                                className={`text-[11px] font-mono tabular-nums shrink-0 ${
                                  isSelected ? 'text-neutral-300' : 'text-neutral-500'
                                }`}
                              >
                                {typ.area}
                              </span>
                            </button>
                          );
                        })}
                    </div>

                    {/* Podium Ground Line */}
                    <div className="w-full h-2 bg-[#111111] rounded-b-md mt-2" />
                  </div>

                  {/* Right: Selected Tier Blueprint & Financial Visual Breakdown */}
                  <div className="md:col-span-7 flex flex-col justify-between bg-white border border-neutral-200 rounded-xl p-4 sm:p-5 space-y-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                          {m.zoneLabels[selectedTypologyIndex] ?? m.zoneLabels[0]}
                        </span>
                        <span className="text-xs font-mono font-semibold text-white bg-[#111111] px-2.5 py-0.5 rounded">
                          {selectedTypology.available} {m.unitsFree}
                        </span>
                      </div>

                      <div>
                        <h5 className="text-lg font-bold text-[#111111] font-display">
                          {selectedTypology.name}
                        </h5>
                        <p className="text-xs text-neutral-600 mt-0.5">{selectedTypology.bedrooms}</p>
                      </div>

                      {/* Proportional Surface Area Visual Bar */}
                      <div className="bg-neutral-50 p-3.5 rounded-lg border border-neutral-200 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-neutral-600 flex items-center gap-1.5">
                            <Maximize2 className="w-3.5 h-3.5 text-[#111111]" />
                            <span>{m.unitSurfaceLabel}</span>
                          </span>
                          <span className="font-mono font-bold text-[#111111]">
                            {selectedTypology.area}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#111111] rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.max(
                                28,
                                Math.round((parseAreaNumeric(selectedTypology.area) / maxArea) * 100)
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200 space-y-2 text-xs">
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-neutral-600">{m.totalAssetAmount}</span>
                        <span className="text-base sm:text-lg font-bold text-[#111111] font-mono tabular-nums">
                          {selectedTypology.price}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-neutral-600">{m.depositLabel}</span>
                        <span className="font-mono font-bold text-[#111111] tabular-nums">
                          {depositAmount.toLocaleString('en-US')} €
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Engineering Highlights & Residential Amenities Visual Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111111] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#111111]" />
                    <span>{m.engineeringHighlightsTitle}</span>
                  </h4>
                  <div className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 flex items-start gap-2.5 text-xs text-neutral-700"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#111111] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#111111] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#111111]" />
                    <span>{m.amenitiesTitle}</span>
                  </h4>
                  <div className="space-y-2">
                    {project.amenities.map((amenity, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 flex items-start gap-2.5 text-xs text-neutral-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Sheet Action Bar */}
              <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleDownloadDossier}
                  className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-[#111111] bg-white hover:bg-neutral-100 border border-neutral-300 rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#111111]" />
                  <span>{m.downloadSpecs}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('reserve')}
                  className="w-full sm:w-auto px-6 py-3 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold rounded-md transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{m.proceedToReserveBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* ACQUISITION & RESERVATION VIEW */
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 relative bg-neutral-100">
                    <img
                      src={project.imagePath}
                      alt={project.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 right-2 bg-[#0A0A0A]/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs text-white flex items-center justify-between gap-2">
                      <span className="font-mono text-white">
                        {project.heightMeters} m · {project.floors} {m.floorsUnit}
                      </span>
                      <span className="text-neutral-300 font-medium">{project.status}</span>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 space-y-2">
                    <h4 className="text-xs font-semibold text-[#111111] uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#111111]" />
                      <span>{m.certificationsTitle}</span>
                    </h4>
                    <ul className="text-xs text-neutral-600 space-y-1">
                      <li>• {project.certification}</li>
                      <li>
                        • {m.architectLabel} {project.architect}
                      </li>
                      <li>
                        • {m.deliveryLabel} {project.completionDate}
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-1">
                      {m.overviewTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
                      {project.fullOverview}
                    </p>
                  </div>

                  {/* Select Typology */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                      {m.typologyLabel}
                    </label>
                    <div className="space-y-2">
                      {project.typologies.map((typ, idx) => (
                        <div
                          key={typ.name}
                          onClick={() => setSelectedTypologyIndex(idx)}
                          className={`p-3 rounded-lg border text-start cursor-pointer transition-all flex items-center justify-between gap-2 ${
                            selectedTypologyIndex === idx
                              ? 'bg-[#111111] border-[#111111] text-white shadow-xs'
                              : 'bg-neutral-50 border-neutral-200 text-[#111111] hover:border-[#111111]'
                          }`}
                        >
                          <div>
                            <span className="font-semibold text-xs block">
                              {typ.name}
                            </span>
                            <span
                              className={`text-[11px] ${
                                selectedTypologyIndex === idx ? 'text-neutral-300' : 'text-neutral-500'
                              }`}
                            >
                              {typ.area} · {typ.bedrooms}
                            </span>
                          </div>
                          <div className="text-end shrink-0">
                            <span
                              className={`font-mono text-xs font-bold block ${
                                selectedTypologyIndex === idx ? 'text-white' : 'text-[#111111]'
                              }`}
                            >
                              {typ.price}
                            </span>
                            <span
                              className={`text-[10px] font-mono ${
                                selectedTypologyIndex === idx ? 'text-neutral-400' : 'text-neutral-500'
                              }`}
                            >
                              {typ.available} {m.unitsFree}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Breakdown Card */}
                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-xs space-y-1.5">
                    <div className="flex justify-between text-neutral-600 gap-2">
                      <span>{m.totalAssetAmount}</span>
                      <span className="font-mono text-[#111111] font-bold">
                        {selectedTypology.price}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-600 gap-2">
                      <span>{m.depositLabel}</span>
                      <span className="font-mono text-[#111111] font-bold">
                        {depositAmount.toLocaleString('en-US')} €
                      </span>
                    </div>
                    <div className="pt-2 text-[11px] text-neutral-500 border-t border-neutral-200 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      <span>{m.escrowNotice}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reservation or Acquisition Form */}
              <div className="pt-6 border-t border-neutral-200">
                <h4 className="text-sm font-semibold text-[#111111] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#111111]" />
                  <span>{m.formHeader}</span>
                </h4>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#111111] mb-1">
                        {m.fullNameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Maria Fontanals / Vance Holdings"
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111111] mb-1">
                        {m.companyLabel}
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Skyline Capital Partners"
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#111111] mb-1">
                        {m.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="investor@domain.com"
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111111] mb-1">
                        {m.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+34 600 000 000"
                        className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1">
                      {m.commentsLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      placeholder={m.commentsPlaceholder}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md text-xs text-[#111111] placeholder-neutral-400 focus:outline-none focus:bg-white focus:border-[#111111] transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleDownloadDossier}
                      className="text-xs text-neutral-600 hover:text-[#111111] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{m.downloadSpecs}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-3 bg-[#111111] hover:bg-neutral-800 disabled:opacity-60 text-white text-xs font-semibold rounded-md transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>{m.submitReservation}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
