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
        return <FileText className="w-5 h-5 text-[#111111]" />;
      case 'privacy':
        return <ShieldAlert className="w-5 h-5 text-[#111111]" />;
      case 'cookies':
        return <Cookie className="w-5 h-5 text-[#111111]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white border border-neutral-200 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl text-[#111111] flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            {getIcon()}
            <div>
              <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block font-semibold">
                {m.legalVersion} {doc.updated}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#111111] font-display">
                {doc.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-[#111111] rounded-lg hover:bg-neutral-100 transition-colors focus:outline-none cursor-pointer"
            aria-label={m.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 flex-1 text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
          {doc.sections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <h4 className="font-semibold text-[#111111] text-sm font-display">
                {section.heading}
              </h4>
              <p className="text-neutral-600">{section.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500">
            <span>{m.legalJurisdiction}</span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#111111] hover:bg-neutral-800 text-white rounded-md transition-colors font-semibold text-xs cursor-pointer"
            >
              {m.legalAcceptBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
