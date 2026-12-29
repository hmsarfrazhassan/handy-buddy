import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'Projects', page: 'projects' },
  { label: 'Pricing', page: 'pricing' },
  { label: 'About', page: 'about' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const isActive = (page: PageRoute) => {
    if (page === 'services' && currentPage === 'service-detail') return true;
    return currentPage === page;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-bold tracking-tight text-[#0A2540] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 rounded-sm"
        >
          Handy <span className="text-[#F97316]">Buddy</span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 rounded-sm ${
                  active ? 'text-[#0A2540]' : 'text-slate-600 hover:text-[#0A2540]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`block h-0.5 mt-0.5 transition-all duration-150 ${
                    active ? 'w-full bg-[#F97316]' : 'w-0 bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0A2540] hover:bg-slate-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.page);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFF7ED] text-[#0A2540] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0A2540]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('faq')}
              className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors cursor-pointer ${
                currentPage === 'faq'
                  ? 'bg-[#FFF7ED] text-[#0A2540] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#0A2540]'
              }`}
            >
              FAQ
            </button>
            <div className="pt-3 mt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => handleNav('booking')}
                className="w-full py-3 text-center text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
