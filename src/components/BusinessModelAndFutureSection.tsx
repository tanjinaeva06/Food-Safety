import React from 'react';
import { ArrowRight, Compass, Globe2, Layers, QrCode, FileDigit, Microscope } from 'lucide-react';
import { BUSINESS_MODEL_STREAMS, FUTURE_ROADMAP } from '../data/mockData';
import { AppView } from './Navbar';

interface BusinessModelAndFutureSectionProps {
  onNavigateView: (view: AppView) => void;
  onOpenBooking: () => void;
}

const ROADMAP_ICONS = [Layers, Microscope, QrCode, FileDigit, Globe2];

export const BusinessModelAndFutureSection: React.FC<BusinessModelAndFutureSectionProps> = ({
  onNavigateView,
  onOpenBooking,
}) => {
  return (
    <>
      {/* Business Model & Revenue Streams */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#006c49] uppercase tracking-wider mb-2">
                Sustainable Business Model
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
                Five Revenue Streams Serving Households &amp; Commercial Food Supply Chains
              </h2>
              <p className="text-sm sm:text-base text-[#414844] mt-3">
                FoodSafe BD pairs accessible consumer pay-per-test fees with recurring B2B
                compliance subscriptions and advisory partnerships.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateView('business')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0f392b] bg-[#e8f5ee] hover:bg-[#d7efe2] border border-[#10b981]/40 rounded-lg transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer"
            >
              Explore Business Packages
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {BUSINESS_MODEL_STREAMS.map((stream) => (
              <div
                key={stream.index}
                className="bg-[#f7f9fb] border border-slate-200 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#006c49] mb-3">
                    {stream.index} · Revenue Stream
                  </div>
                  <h3 className="text-base font-semibold text-[#002318] leading-snug">
                    {stream.title}
                  </h3>
                  <div className="text-xs font-medium text-[#0284c7] mt-1.5">
                    {stream.audience}
                  </div>
                  <p className="text-sm text-[#414844] mt-3 leading-relaxed">
                    {stream.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Innovation Section */}
      <section className="py-16 sm:py-20 bg-[#002318] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#6cf8bb] uppercase tracking-wider mb-3">
                <Compass className="w-4 h-4" />
                Long-Term Biotechnology Vision
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                The Future of Food Safety in Bangladesh
              </h2>
              <p className="text-sm sm:text-base text-[#c0ecd7] mt-4 leading-relaxed">
                As a digital biotech platform, FoodSafe BD is designed to grow from an urban
                screening and partner-lab coordination layer into a nationwide food safety and
                traceability infrastructure.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#002318] bg-[#6cf8bb] hover:bg-[#4edea3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book a Prototype Test
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView('customer')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Open Customer Dashboard
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FUTURE_ROADMAP.map((item, idx) => {
                const Icon = ROADMAP_ICONS[idx % ROADMAP_ICONS.length];
                return (
                  <div
                    key={item.index}
                    className={`bg-[#0f392b] border border-[#264e3f] rounded-2xl p-5 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-[#6cf8bb]">
                        Horizon {item.index}
                      </span>
                      <Icon className="w-4 h-4 text-[#a5d0bc]" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-[#c0ecd7]/90 mt-2 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
