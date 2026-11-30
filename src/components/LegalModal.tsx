import React from 'react';
import { LegalDocType, Locale } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { getLocalizedLegalTexts } from '../i18n/localizedContent.ts';
import { X, ShieldAlert, FileText, Cookie } from 'lucide-react';

interface LegalModalProps {
  locale: Locale;
  type: LegalDocType | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ locale, type, onClose }) => {
  if (!type) return null;

  const legalTexts = getLocalizedLegalTexts(locale);
  const doc = legalTexts[type];
  if (!doc) return null;

  const m = TRANSLATIONS[locale].modals;

  const getIcon = () => {
    switch (type) {
      case 'terms':
        return <FileText className="w-5 h-5 text-[#8F592B]" />;
      case 'privacy':
        return <ShieldAlert className="w-5 h-5 text-[#8F592B]" />;
      case 'cookies':
        return <Cookie className="w-5 h-5 text-[#8F592B]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white border border-stone-200 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl text-stone-900 flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            {getIcon()}
            <div>
              <span className="text-[10px] text-[#8F592B] font-mono uppercase tracking-wider block font-medium">
                {m.legalVersion} {doc.updated}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 font-display">
                {doc.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-800 rounded-lg hover:bg-stone-100 transition-colors focus:outline-none cursor-pointer"
            aria-label={m.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 flex-1 text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
          {doc.sections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <h4 className="font-semibold text-stone-900 text-sm font-display">
                {section.heading}
              </h4>
              <p className="text-stone-600">{section.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500">
            <span>{m.legalJurisdiction}</span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#26211D] hover:bg-[#151311] text-white rounded-md transition-colors font-medium text-xs cursor-pointer"
            >
              {m.legalAcceptBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
