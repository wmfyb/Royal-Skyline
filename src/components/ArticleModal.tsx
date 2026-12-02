import React from 'react';
import { BlogPost, Locale } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { X, Share2, Check } from 'lucide-react';

interface ArticleModalProps {
  locale: Locale;
  post: BlogPost | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ locale, post, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  if (!post) return null;

  const m = TRANSLATIONS[locale].modals;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative bg-white border border-neutral-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-[#111111] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 text-xs text-[#111111] font-semibold tracking-wider uppercase">
            <span>{post.category}</span>
            <span aria-hidden="true" className="text-neutral-300">·</span>
            <span className="text-neutral-500 normal-case font-normal">{post.readTime}</span>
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
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
            <img
              src={post.imagePath}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight font-display mb-4 leading-snug">
              {post.title}
            </h2>

            {/* Author and Date Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-neutral-200 text-xs text-neutral-600">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center text-white font-bold font-mono">
                  {post.author.name.charAt(0)}
                </div>
                <div>
                  <span className="text-[#111111] font-medium block">{post.author.name}</span>
                  <span className="text-neutral-500 text-[11px]">{post.author.role}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span>{post.date}</span>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-neutral-600 hover:text-[#111111] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#111111]" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? m.copied : m.share}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Lead Quote */}
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-700 text-sm leading-relaxed italic">
            "{post.excerpt}"
          </div>

          {/* Article Paragraphs */}
          <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed font-light">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Footer note */}
          <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-neutral-500 font-medium">{m.articleSource}</span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              {m.finishReading}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
