import React from 'react';
import { ArrowRight, FlaskConical, ShieldCheck, Building2, UserCheck } from 'lucide-react';
import { LabIllustration } from './LabIllustration';
import { AppView } from './Navbar';

interface HeroSectionProps {
  onExploreServices: () => void;
  onBookTest: () => void;
  onNavigateView: (view: AppView) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onBookTest,
  onNavigateView,
}) => {
  return (
    <section className="pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-slate-200 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Two-column editorial + biotech laboratory split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-semibold text-[#006c49] tracking-tight mb-3">
              FoodSafe BD · Know Your Food. Protect Your Health.
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#002318] text-balance mb-5">
              Is Your Food Really Safe?
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#414844] max-w-xl mb-8">
              Making food quality testing accessible, transparent, and convenient through
              biotechnology. Built for households, restaurants, grocery suppliers, and food
              producers across Bangladesh.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg shadow-xs transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                <FlaskConical className="w-4 h-4" />
                Explore Testing Services
              </button>

              <button
                type="button"
                onClick={onBookTest}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0f392b] bg-[#e8f5ee] hover:bg-[#d7efe2] border border-[#10b981]/40 hover:border-[#10b981] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                Book a Food Test
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Portal Shortcuts */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#414844]">
              <button
                type="button"
                onClick={() => onNavigateView('customer')}
                className="inline-flex items-center gap-2 font-medium text-[#0f392b] hover:text-[#006c49] transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-[#006c49]" />
                Household &amp; Consumer Dashboard
              </button>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                /
              </span>
              <button
                type="button"
                onClick={() => onNavigateView('business')}
                className="inline-flex items-center gap-2 font-medium text-[#0f392b] hover:text-[#0284c7] transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[#0284c7]" />
                Restaurant &amp; Business Portal
              </button>
            </div>
          </div>

          {/* Right Column: Custom Laboratory Vector Illustration */}
          <div className="lg:col-span-6 flex">
            <LabIllustration />
          </div>
        </div>

        {/* Full-width 4-column summary strip placed cleanly below the split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xs font-mono text-[#006c49] mb-1">01 / Testing Scope</div>
            <div className="text-base font-semibold text-[#002318]">
              Screening &amp; Confirmatory
            </div>
            <p className="text-sm text-[#414844] mt-1">
              Clear separation between rapid preliminary checks and partner lab assays.
            </p>
          </div>

          <div>
            <div className="text-xs font-mono text-[#006c49] mb-1">02 / Sample Logistics</div>
            <div className="text-base font-semibold text-[#002318]">
              Cold-Chain Pickup or Drop-off
            </div>
            <p className="text-sm text-[#414844] mt-1">
              Barcoded tamper-evident handling from doorstep to partner laboratory.
            </p>
          </div>

          <div>
            <div className="text-xs font-mono text-[#0284c7] mb-1">03 / Digital Transparency</div>
            <div className="text-base font-semibold text-[#002318]">
              Structured Digital Reports
            </div>
            <p className="text-sm text-[#414844] mt-1">
              Quantitative metrics paired with clear reference limits and safety notes.
            </p>
          </div>

          <div>
            <div className="text-xs font-mono text-[#006c49] mb-1">04 / Prototype Scope</div>
            <div className="text-base font-semibold text-[#002318] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#006c49]" />
              Bangladesh Focus
            </div>
            <p className="text-sm text-[#414844] mt-1">
              Built for households, restaurants, groceries, and SME food producers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
