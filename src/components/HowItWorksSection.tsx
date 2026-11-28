import React from 'react';
import {
  ClipboardList,
  Truck,
  Microscope,
  FileCheck2,
  Clock,
  Eye,
  Building,
  Smile,
  BookOpenCheck,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Select your testing service',
    desc: 'Choose between rapid adulteration screening or confirmatory laboratory testing for milk, spices, drinking water, or cooked food.',
    icon: ClipboardList,
  },
  {
    num: '02',
    title: 'Book sample collection or drop-off',
    desc: 'Request sealed cold-chain courier pickup from your home or kitchen, or drop off your sample at a designated collection hub.',
    icon: Truck,
  },
  {
    num: '03',
    title: 'Sample is tested by a qualified laboratory partner',
    desc: 'Barcoded samples enter a tracked chain of custody and are analyzed by qualified partner laboratory specialists.',
    icon: Microscope,
  },
  {
    num: '04',
    title: 'Receive your digital report',
    desc: 'Download your structured digital laboratory report showing quantitative readings, reference limits, and clear guidance.',
    icon: FileCheck2,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Convenient testing access',
    desc: 'Online booking in under two minutes with scheduled doorstep pickup or neighborhood hub drop-off—eliminating complex lab visits.',
    icon: Clock,
  },
  {
    title: 'Transparent digital reporting',
    desc: 'Every result presents measured values alongside applicable reference limits and plain-language interpretation.',
    icon: Eye,
  },
  {
    title: 'Qualified laboratory partnerships',
    desc: 'Our asset-light coordination layer connects households and SMEs directly with qualified analytical laboratory partners.',
    icon: Building,
  },
  {
    title: 'Customer-friendly service',
    desc: 'Dedicated dashboards for families and commercial kitchens, with guided sample packaging instructions and local support.',
    icon: Smile,
  },
  {
    title: 'Food safety awareness',
    desc: 'Beyond testing, FoodSafe BD educates communities on safe storage, hygiene protocols, and evidence-based adulteration literacy.',
    icon: BookOpenCheck,
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <>
      {/* How It Works */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono text-[#006c49] uppercase tracking-wider mb-2">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
              Four Structured Steps From Sample Collection to Digital Report
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-[#f7f9fb] border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-sm font-semibold text-[#006c49] tabular-nums">
                        Step {step.num}
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#0f392b]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-[#002318] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#414844] mt-2.5 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose FoodSafe BD? */}
      <section className="py-16 sm:py-20 bg-[#f7f9fb] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono text-[#006c49] uppercase tracking-wider mb-2">
                Why Choose FoodSafe BD?
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
                Built for Clinical Clarity &amp; Everyday Accessibility
              </h2>
              <p className="text-sm sm:text-base text-[#414844] mt-4 leading-relaxed">
                Food testing in Bangladesh has historically been restricted to large industrial
                exporters. FoodSafe BD brings biotechnology screening and partner lab diagnostics
                to everyday consumers and growing food businesses.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`bg-white border border-slate-200 rounded-xl p-5 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#e8f5ee] text-[#006c49] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[#002318]">{item.title}</h3>
                        <p className="text-sm text-[#414844] mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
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
