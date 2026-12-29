import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/handyData';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#0A2540] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand Summary */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-bold tracking-tight text-white cursor-pointer"
            >
              Handy <span className="text-[#F97316]">Buddy</span>
            </button>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-xs">
              Licensed residential handyman team delivering dependable plumbing, electrical,
              carpentry, and general home maintenance with upfront pricing.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Free Estimate
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  About Us &amp; Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Completed Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Pricing &amp; Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="hover:text-[#F97316] transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="tel:+15125550194"
                  className="tabular-nums font-medium text-white hover:text-[#F97316] transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#F97316] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Handy Buddy Home Services LLC. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <span>Licensed &amp; Insured</span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.serviceRadius}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
