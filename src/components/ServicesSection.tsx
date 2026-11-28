import React, { useState } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { TESTING_SERVICES, ServiceCategory, TestingService } from '../data/mockData';

interface ServicesSectionProps {
  onSelectServiceToBook: (service: TestingService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceToBook,
}) => {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');

  const filteredServices =
    filter === 'all'
      ? TESTING_SERVICES
      : TESTING_SERVICES.filter((svc) =>
          filter === 'screening'
            ? svc.category === 'screening' || svc.category === 'hybrid'
            : svc.category === 'confirmatory' || svc.category === 'hybrid'
        );

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#f7f9fb] border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#006c49] uppercase tracking-wider mb-2">
              Our Testing Services
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
              Targeted Screening &amp; Confirmatory Laboratory Panels
            </h2>
            <p className="text-base text-[#414844] mt-3">
              Select affordable rapid screening for routine adulteration checks, or book
              confirmatory laboratory testing for quantitative microbiological and chemical
              analysis.
            </p>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="group"
            aria-label="Filter testing services by methodology"
            className="inline-flex items-center gap-1 p-1 bg-[#e6e8ea] rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#002318] shadow-xs'
                  : 'text-[#414844] hover:text-[#002318]'
              }`}
            >
              All Services (5)
            </button>
            <button
              type="button"
              onClick={() => setFilter('screening')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'screening'
                  ? 'bg-white text-[#002318] shadow-xs'
                  : 'text-[#414844] hover:text-[#002318]'
              }`}
            >
              Rapid Screening
            </button>
            <button
              type="button"
              onClick={() => setFilter('confirmatory')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'confirmatory'
                  ? 'bg-white text-[#002318] shadow-xs'
                  : 'text-[#414844] hover:text-[#002318]'
              }`}
            >
              Confirmatory Lab
            </button>
          </div>
        </div>

        {/* Scientific Methodology Distinction Banner */}
        <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#e8f5ee] text-[#006c49] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-semibold">
              SCR
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#002318]">
                Rapid Screening Services
              </h3>
              <p className="text-sm text-[#414844] mt-1">
                Fast colorimetric, enzymatic, and lactometric indicator checks designed for
                affordable triage (6–24h). Positive flags are guided to confirmatory lab assays.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:border-l md:border-slate-200 md:pl-6">
            <div className="w-9 h-9 rounded-lg bg-[#f0f8ff] text-[#0284c7] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-semibold">
              LAB
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#002318]">
                Confirmatory Laboratory Testing
              </h3>
              <p className="text-sm text-[#414844] mt-1">
                Quantitative microbiological culture, heavy-metal spectrometry, and contaminant
                assays performed by qualified partner laboratories (48–96h).
              </p>
            </div>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isScreening = service.category === 'screening';
            const isConfirmatory = service.category === 'confirmatory';

            return (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between transition-colors hover:border-[#006c49]/40"
              >
                <div>
                  {/* Unboxed quiet metadata line */}
                  <div className="flex items-center justify-between gap-3 text-xs mb-3">
                    <span
                      className={`font-semibold ${
                        isScreening
                          ? 'text-[#006c49]'
                          : isConfirmatory
                          ? 'text-[#0284c7]'
                          : 'text-[#0f392b]'
                      }`}
                    >
                      {service.categoryLabel}
                    </span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {service.code}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#002318] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#414844] mt-2 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Key parameters */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="text-xs font-semibold text-[#191c1e] mb-2.5">
                      Parameters Covered (Demo Scope)
                    </div>
                    <ul className="space-y-2">
                      {service.parameters.map((param) => (
                        <li
                          key={param}
                          className="flex items-start gap-2 text-sm text-[#414844]"
                        >
                          <Check className="w-4 h-4 text-[#006c49] shrink-0 mt-0.5" />
                          <span>{param}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Methodology clarity note */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
                    <Info className="w-3.5 h-3.5 text-[#0284c7] shrink-0 mt-0.5" />
                    <span>{service.methodologyNote}</span>
                  </div>
                </div>

                {/* Pricing & Book CTA */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">
                      Turnaround · <span className="font-mono">{service.turnaround}</span>
                    </div>
                    <div className="text-lg font-bold font-mono tabular-nums text-[#002318] mt-0.5">
                      ৳{service.priceBdt.toLocaleString()}
                      <span className="text-xs font-sans font-normal text-slate-500 ml-1">
                        / sample (Demo)
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceToBook(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Test
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
