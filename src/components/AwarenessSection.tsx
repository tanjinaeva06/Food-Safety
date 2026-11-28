import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, BookOpen, X } from 'lucide-react';
import { AWARENESS_ARTICLES, AwarenessArticle } from '../data/mockData';

export const AwarenessSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<AwarenessArticle | null>(null);

  const categories = [
    'All',
    'Adulteration Science',
    'Why Testing Matters',
    'Storage & Hygiene',
    'Consumer Guide',
  ];

  const filtered =
    activeCategory === 'All'
      ? AWARENESS_ARTICLES
      : AWARENESS_ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <section id="awareness" className="py-16 sm:py-20 bg-[#f7f9fb] border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#006c49] uppercase tracking-wider mb-2">
              Food Safety Education &amp; Awareness
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
              Evidence-Based Food Safety Literacy for Homes &amp; Kitchens
            </h2>
            <p className="text-sm sm:text-base text-[#414844] mt-3">
              Learn how possible adulteration occurs, why routine testing matters, and how proper
              storage protects nutritional safety.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter food safety articles"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0f392b] text-white border-[#0f392b]'
                    : 'bg-white text-[#414844] border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scientific Integrity Caveat Box */}
        <div className="mb-8 bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
          <div className="text-sm text-[#414844] leading-relaxed">
            <strong className="text-[#002318]">Scientific Guidance on Home Checks:</strong>{' '}
            Visual cues, smell, or informal home tricks cannot reliably detect all chemical
            adulterants, heavy metals, pesticide residues, or pathogens. Treat visual observations
            only as early warning signs and rely on validated screening or laboratory testing for
            confirmation.
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                  <span className="font-semibold text-[#006c49]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-lg font-semibold text-[#002318] leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-[#414844] mt-2.5 leading-relaxed">
                  {article.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-[#414844]">
                  {article.keyPoints.slice(0, 2).map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="font-mono text-[#006c49] text-xs mt-1">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  FoodSafe BD Awareness Brief
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f392b] hover:text-[#006c49] cursor-pointer"
                >
                  Read Full Guide
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="awareness-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="font-semibold text-[#006c49]">{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="awareness-modal-title"
              className="text-xl sm:text-2xl font-semibold text-[#002318] leading-snug"
            >
              {selectedArticle.title}
            </h3>

            <p className="text-sm sm:text-base text-[#414844] mt-3 leading-relaxed">
              {selectedArticle.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-sm font-semibold text-[#002318] mb-3">
                Key Scientific Takeaways
              </h4>
              <ul className="space-y-3 text-sm text-[#414844]">
                {selectedArticle.keyPoints.map((pt, index) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#006c49] mt-0.5">
                      0{index + 1}
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedArticle.scientificCaveat && (
              <div className="mt-6 p-4 rounded-xl bg-[#f0f8ff] border border-[#93ccff] text-sm text-[#003554]">
                {selectedArticle.scientificCaveat}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
