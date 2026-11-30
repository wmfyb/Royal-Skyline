import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building,
  MessageSquare,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
  Video,
  Car,
} from 'lucide-react';
import { City, Locale } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { getLocalizedOffices } from '../i18n/localizedContent.ts';

interface ContactSectionProps {
  locale: Locale;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ locale }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    targetCity: 'Global' as 'Global' | City,
    operationalInquiry: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketRef, setTicketRef] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const t = TRANSLATIONS[locale];
  const offices = getLocalizedOffices(locale);
  const visitIcons = [Car, Video, ShieldCheck];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = t.contact.nameError;
    }
    if (!formData.company.trim()) {
      newErrors.company = t.contact.companyError;
    }
    if (!formData.email.trim()) {
      newErrors.email = t.contact.emailRequiredError;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.emailInvalidError;
    }
    if (!formData.operationalInquiry.trim()) {
      newErrors.operationalInquiry = t.contact.inquiryError;
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const generatedRef = `ROYAL-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const response = await fetch('https://formspree.io/f/mnpdyyal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Royal Skyline - Consulta Operativa (${formData.targetCity}) [${generatedRef}]`,
          formType: 'Contacte Corporatiu',
          reference: generatedRef,
          fullName: formData.fullName.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          targetCity: formData.targetCity,
          message: formData.operationalInquiry.trim(),
          locale,
        }),
      });

      if (!response.ok) {
        throw new Error('Formspree error');
      }

      setTicketRef(generatedRef);
      setSubmitted(true);
    } catch {
      setSubmitError(
        'No s’ha pogut enviar la sol·licitud en aquest moment. Si us plau, torna-ho a intentar d’aquí a uns instants.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      company: '',
      email: '',
      targetCity: 'Global',
      operationalInquiry: '',
    });
    setSubmitError(null);
    setSubmitted(false);
  };

  const localizedCityLabel = (city: 'Global' | City) => t.cities[city];

  return (
    <section className="pt-28 sm:pt-32 pb-24 bg-[#F8F7F4] flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8F592B] mb-2">
            <Mail className="w-3.5 h-3.5 text-[#e09f65]" />
            <span>{t.contact.kicker}</span>
            <span aria-hidden="true" className="text-stone-400">·</span>
            <span className="text-stone-600 normal-case font-normal">{t.contact.kickerSub}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight font-display [text-wrap:balance]">
            {t.contact.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed font-light">
            {t.contact.subtitleBefore}{' '}
            <strong className="font-semibold text-stone-800">Royal Skyline Global</strong>{' '}
            {t.contact.subtitleAfter}
          </p>
        </div>

        {/* 2-Column Split: Office Locations (Left) and Operational Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: 3 Physical Offices Data */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Building className="w-4 h-4 text-[#e09f65]" />
              <span>{t.contact.officesTitle}</span>
            </h3>

            <div className="space-y-4">
              {offices.map((office) => (
                <div
                  key={office.city}
                  className="bg-white border border-stone-200 rounded-xl p-5 hover:border-[#e09f65]/50 hover:shadow-xs transition-all shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-bold text-stone-900 text-base font-display">
                      {t.contact.hubPrefix} {t.cities[office.city]}
                    </span>
                    <span className="text-[11px] text-[#8F592B] font-mono font-medium">
                      {office.timezone}
                    </span>
                  </div>

                  <p className="text-xs text-stone-500 mb-3 font-medium">{office.name}</p>

                  <div className="space-y-2 text-xs text-stone-700 pt-2 border-t border-stone-150">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                      <span className="text-stone-600">{office.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-3.5 h-3.5 text-[#8F592B] shrink-0" />
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#1F1C19] transition-colors font-mono font-medium text-stone-800"
                      >
                        {office.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Mail className="w-3.5 h-3.5 text-[#8F592B] shrink-0" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-[#1F1C19] transition-colors text-stone-800 font-medium"
                      >
                        {office.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5 text-stone-500 text-[11px] pt-1">
                      <Clock className="w-3 h-3 text-stone-400 shrink-0" />
                      <span>{office.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Operational Form */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900 mb-2 font-display flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#e09f65]" />
              <span>{t.contact.formTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mb-6 font-light">
              {t.contact.formSubtitle}
            </p>

            {submitted ? (
              <div className="py-8 text-center space-y-5 animate-in fade-in duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-stone-900 font-display mb-1">
                    {t.contact.successTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                    {t.contact.successPrefix}{' '}
                    <strong className="text-stone-900">{formData.fullName}</strong>.{' '}
                    {t.contact.successMiddle}{' '}
                    <strong className="text-[#8F592B]">{localizedCityLabel(formData.targetCity)}</strong>{' '}
                    {t.contact.successSuffix}
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 max-w-sm mx-auto text-xs text-start space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">{t.contact.refLabel}</span>
                    <span className="font-mono text-[#8F592B] font-bold">{ticketRef}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">{t.contact.companyLabel}</span>
                    <span className="text-stone-800 font-medium break-words text-end">{formData.company}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-stone-500 shrink-0">{t.contact.replyChannelLabel}</span>
                    <span className="text-stone-800 break-all text-end">{formData.email}</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-[#26211D] hover:bg-[#151311] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {t.contact.newInquiryBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t.contact.namePlaceholder}
                    className={`w-full px-3.5 py-2.5 bg-stone-50 border rounded-md text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.fullName
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-stone-300 focus:border-[#e09f65]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    {t.contact.companyFieldLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder={t.contact.companyPlaceholder}
                    className={`w-full px-3.5 py-2.5 bg-stone-50 border rounded-md text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.company
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-stone-300 focus:border-[#e09f65]'
                    }`}
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.company}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.contact.emailPlaceholder}
                    className={`w-full px-3.5 py-2.5 bg-stone-50 border rounded-md text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-stone-300 focus:border-[#e09f65]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    {t.contact.marketLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['Global', 'Dubai', 'Miami', 'Tokio'] as const).map((city) => (
                      <button
                        type="button"
                        key={city}
                        onClick={() => setFormData({ ...formData, targetCity: city })}
                        className={`py-2 px-2 text-xs font-medium rounded-md border text-center transition-all cursor-pointer ${
                          formData.targetCity === city
                            ? 'bg-[#26211D] text-white border-[#26211D] font-semibold shadow-xs'
                            : 'bg-stone-50 border-stone-250 text-stone-700 hover:border-stone-400 hover:bg-white'
                        }`}
                      >
                        {localizedCityLabel(city)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    {t.contact.inquiryLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.operationalInquiry}
                    onChange={(e) =>
                      setFormData({ ...formData, operationalInquiry: e.target.value })
                    }
                    placeholder={t.contact.inquiryPlaceholder}
                    className={`w-full px-3.5 py-2.5 bg-stone-50 border rounded-md text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-colors resize-none ${
                      errors.operationalInquiry
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-stone-300 focus:border-[#e09f65]'
                    }`}
                  />
                  {errors.operationalInquiry && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.operationalInquiry}</span>
                    </p>
                  )}
                </div>

                <p className="text-[11px] text-stone-500 leading-relaxed">
                  {t.contact.privacyNote}
                </p>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 bg-[#e09f65] hover:bg-[#cf8c51] disabled:opacity-50 text-[#1F1C19] text-xs sm:text-sm font-semibold rounded-md transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>
                      {t.contact.submittingText} {localizedCityLabel(formData.targetCity)}...
                    </span>
                  ) : (
                    <>
                      <span>{t.contact.submitBtn}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Private Visit Modalities */}
        <div className="mt-16 pt-14 border-t border-stone-250">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
              {t.contact.visitKicker}
            </span>
            <h2 className="text-2xl font-bold text-stone-900 font-display">
              {t.contact.visitTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.contact.visitModes.map((mode, idx) => {
              const Icon = visitIcons[idx] ?? Car;
              return (
                <div key={mode.title} className="bg-white p-6 rounded-xl border border-stone-200 shadow-xs">
                  <div className="w-9 h-9 rounded-lg bg-[#f6eee4] border border-[#e09f65]/30 text-[#8F592B] flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-stone-900 font-display mb-1.5">
                    {mode.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-light">{mode.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-14 pt-12 border-t border-stone-250 max-w-4xl">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8F592B] block mb-1">
              {t.contact.faqKicker}
            </span>
            <h2 className="text-2xl font-bold text-stone-900 font-display">
              {t.contact.faqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {t.contact.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/70 transition-colors"
                  >
                    <span className="text-sm font-semibold text-stone-900 font-display">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8F592B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed font-light border-t border-stone-150">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
