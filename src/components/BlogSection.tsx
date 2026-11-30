import React, { useState, useEffect } from 'react';
import { BlogPost, Locale } from '../types/index.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { getLocalizedBlogPosts } from '../i18n/localizedContent.ts';
import { BookOpen, ArrowRight, Mail, CheckCircle2 } from 'lucide-react';

interface BlogSectionProps {
  locale: Locale;
  onSelectArticle: (post: BlogPost) => void;
}

const ALL_CATEGORIES_KEY = '__ALL__';

export const BlogSection: React.FC<BlogSectionProps> = ({ locale, onSelectArticle }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORIES_KEY);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const t = TRANSLATIONS[locale].blog;
  const localizedPosts = getLocalizedBlogPosts(locale);

  useEffect(() => {
    setSelectedCategory(ALL_CATEGORIES_KEY);
  }, [locale]);

  const postCategories = Array.from(new Set(localizedPosts.map((p) => p.category)));

  // Initial "All" view shows 1 representative article from each topic (3 total);
  // selecting a specific topic reveals all articles belonging to that topic.
  const representativePosts = postCategories
    .map((cat) => localizedPosts.find((p) => p.category === cat))
    .filter((p): p is BlogPost => Boolean(p));

  const filteredPosts =
    selectedCategory === ALL_CATEGORIES_KEY
      ? representativePosts
      : localizedPosts.filter((p) => p.category === selectedCategory);

  const leadPost = localizedPosts[0];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    setNewsletterError(null);
    setNewsletterSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mnpdyyal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'Royal Skyline - Nova subscripció al Butlletí d’Intel·ligència',
          formType: 'Subscripció Newsletter Blog',
          email,
          locale,
        }),
      });

      if (!response.ok) {
        throw new Error('Formspree error');
      }

      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    } catch {
      setNewsletterError('No s’ha pogut completar la subscripció ara mateix.');
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <section className="pt-28 sm:pt-32 pb-24 bg-[#F2F1EC] flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8F592B] mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#e09f65]" />
              <span>{t.kicker}</span>
              <span aria-hidden="true" className="text-stone-400">·</span>
              <span className="text-stone-600 normal-case font-normal">{t.kickerSub}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight font-display [text-wrap:balance]">
              {t.title}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md font-light">{t.subtitle}</p>
        </div>

        {/* Featured Lead Study with Image */}
        <article className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch group">
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto min-h-[280px] bg-stone-100 overflow-hidden">
            <img
              src={leadPost.imagePath}
              alt={leadPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
                <span className="font-semibold text-[#8F592B] uppercase tracking-wider">
                  {t.featuredBadge}
                </span>
                <span aria-hidden="true">·</span>
                <span>{leadPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadPost.readTime}</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 font-display mb-3 group-hover:text-[#8F592B] transition-colors leading-snug">
                {leadPost.title}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed font-light mb-6">
                {leadPost.excerpt}
              </p>
            </div>
            <div className="pt-4 border-t border-stone-150 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs">
                <span className="font-semibold text-stone-900 block">{leadPost.author.name}</span>
                <span className="text-stone-500">{leadPost.date}</span>
              </div>
              <button
                onClick={() => onSelectArticle(leadPost)}
                className="px-4 py-2.5 text-xs font-semibold text-[#1F1C19] bg-[#e09f65] hover:bg-[#cf8c51] rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t.readFullReport}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </article>

        {/* Category Filter Tabs (responsive 2x2 grid on narrow phones, clean single row on sm+) */}
        <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 p-1 bg-white border border-stone-250 rounded-lg w-full sm:w-fit max-w-full shadow-xs">
          <button
            onClick={() => setSelectedCategory(ALL_CATEGORIES_KEY)}
            className={`min-w-0 px-2.5 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium leading-tight rounded-md transition-all text-center cursor-pointer sm:whitespace-nowrap ${
              selectedCategory === ALL_CATEGORIES_KEY
                ? 'bg-[#26211D] text-white font-semibold shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t.allCategories} ({representativePosts.length})
          </button>
          {postCategories.map((cat) => {
            const count = localizedPosts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-w-0 px-2.5 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium leading-tight rounded-md transition-all text-center cursor-pointer sm:whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#26211D] text-white font-semibold shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Articles Grid with 4:3 Editorial Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#e09f65]/50 transition-all duration-300 hover:shadow-md shadow-xs group"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={post.imagePath}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 pb-4">
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
                    <span className="text-[#8F592B] font-semibold">{post.category}</span>
                    <span aria-hidden="true" className="text-stone-400">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-stone-900 mb-3 font-display group-hover:text-[#8F592B] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-stone-150 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-medium">{post.date}</span>
                <button
                  onClick={() => onSelectArticle(post)}
                  className="text-xs font-semibold text-[#8F592B] hover:text-[#1F1C19] flex items-center gap-1 transition-colors cursor-pointer group-hover:translate-x-0.5"
                >
                  <span>{t.readStudy}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Executive Market Briefing Subscription */}
        <div className="bg-white border border-stone-200 rounded-2xl p-7 sm:p-9 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8F592B] mb-1">
              <Mail className="w-3.5 h-3.5 text-[#e09f65]" />
              <span>{t.newsletterKicker}</span>
            </div>
            <h2 className="text-xl font-bold text-stone-900 font-display mb-1">
              {t.newsletterTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-light">{t.newsletterBody}</p>
          </div>

          {newsletterSubscribed ? (
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-lg">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.newsletterSuccess}</span>
            </div>
          ) : (
            <div className="w-full lg:w-auto space-y-2">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  className="px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-md text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white focus:border-[#e09f65] sm:min-w-[240px]"
                />
                <button
                  type="submit"
                  disabled={newsletterSubmitting}
                  className="px-5 py-2.5 bg-[#e09f65] hover:bg-[#cf8c51] disabled:opacity-60 text-[#1F1C19] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {newsletterSubmitting ? '...' : t.newsletterButton}
                </button>
              </form>
              {newsletterError && (
                <p className="text-xs text-rose-600">{newsletterError}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
