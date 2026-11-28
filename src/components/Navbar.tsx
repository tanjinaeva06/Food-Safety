import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'home' | 'customer' | 'business';

interface NavbarProps {
  currentView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigateView,
  onOpenBooking,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-lg font-bold tracking-tight text-[#0f392b] whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] rounded-md px-1 -ml-1 cursor-pointer"
        >
          FoodSafe BD
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#414844]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'services')}
            className="hover:text-[#0f392b] hover:underline underline-offset-8 decoration-[#10b981] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'lab-report')}
            className="hover:text-[#0f392b] hover:underline underline-offset-8 decoration-[#10b981] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lab Report
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'awareness')}
            className="hover:text-[#0f392b] hover:underline underline-offset-8 decoration-[#10b981] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Awareness
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('customer')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-8 decoration-2 ${
              currentView === 'customer'
                ? 'text-[#0f392b] font-semibold underline decoration-[#0f392b]'
                : 'hover:text-[#0f392b] hover:underline decoration-[#10b981]'
            }`}
          >
            Customer Portal
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('business')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-8 decoration-2 ${
              currentView === 'business'
                ? 'text-[#0f392b] font-semibold underline decoration-[#0f392b]'
                : 'hover:text-[#0f392b] hover:underline decoration-[#10b981]'
            }`}
          >
            Business Portal
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
          >
            Book a Test
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0f392b] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'services')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#191c1e] hover:bg-[#f2f4f6] cursor-pointer"
          >
            Testing Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'how-it-works')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#191c1e] hover:bg-[#f2f4f6] cursor-pointer"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'lab-report')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#191c1e] hover:bg-[#f2f4f6] cursor-pointer"
          >
            Digital Lab Report
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'awareness')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#191c1e] hover:bg-[#f2f4f6] cursor-pointer"
          >
            Food Safety Awareness
          </button>
          <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('customer')}
              className={`px-3 py-3 rounded-lg text-sm font-semibold text-center border cursor-pointer ${
                currentView === 'customer'
                  ? 'bg-[#e8f5ee] text-[#0f392b] border-[#10b981]'
                  : 'bg-white text-[#0f392b] border-slate-200'
              }`}
            >
              Customer Portal
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('business')}
              className={`px-3 py-3 rounded-lg text-sm font-semibold text-center border cursor-pointer ${
                currentView === 'business'
                  ? 'bg-[#e8f5ee] text-[#0f392b] border-[#10b981]'
                  : 'bg-white text-[#0f392b] border-slate-200'
              }`}
            >
              Business Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
