import React from 'react';
import { AppView } from './Navbar';

interface FooterProps {
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateView }) => {
  return (
    <footer className="bg-[#f7f9fb] border-t border-slate-200 py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5">
            <div className="text-lg font-bold tracking-tight text-[#002318]">
              FoodSafe BD
            </div>
            <p className="text-sm font-medium text-[#006c49] mt-1">
              Know Your Food. Protect Your Health.
            </p>
            <p className="text-sm text-[#414844] mt-3 max-w-md leading-relaxed">
              A biotechnology-driven food safety screening, laboratory coordination, and
              digital transparency platform designed for Bangladesh.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-[#002318] mb-3">Platform</div>
            <ul className="space-y-2 text-sm text-[#414844]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'services')}
                  className="hover:text-[#002318] cursor-pointer"
                >
                  Testing Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'lab-report')}
                  className="hover:text-[#002318] cursor-pointer"
                >
                  Sample Digital Report
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'awareness')}
                  className="hover:text-[#002318] cursor-pointer"
                >
                  Food Safety Awareness
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#002318] mb-3">Portals &amp; Pilot Info</div>
            <ul className="space-y-2 text-sm text-[#414844]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('customer')}
                  className="hover:text-[#002318] cursor-pointer"
                >
                  Customer Dashboard (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('business')}
                  className="hover:text-[#002318] cursor-pointer"
                >
                  Business Dashboard (Demo)
                </button>
              </li>
              <li className="text-xs text-slate-500 pt-1">
                Prototype Concept · Dhaka Pilot Network (Demo Placeholder)
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            © 2026 FoodSafe BD Startup Prototype. Built for academic &amp; investor demonstration.
          </span>
          <span>
            Disclaimer: All reports, fees, and laboratory partner labels shown are illustrative
            DEMO DATA.
          </span>
        </div>
      </div>
    </footer>
  );
};
