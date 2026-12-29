import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/handyData';
import { ResilientImage } from '../components/ResilientImage';
import { PageRoute, TradeCategory } from '../types';

interface ServicesPageProps {
  onSelectService: (serviceId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const CATEGORIES: TradeCategory[] = ['All', 'Plumbing', 'Electrical', 'Carpentry', 'General'];

export function ServicesPage({ onSelectService, onNavigate }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<TradeCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white text-[#0A2540]">
      {/* Page Hero */}
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            Services Directory
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Complete home repair &amp; maintenance solutions
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Every trade backed by upfront flat-rate quotes, stocked service vans, and our 12-month
            written workmanship guarantee.
          </p>
        </div>
      </section>

      {/* Filter + Catalog */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#0A2540] text-white'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-500 tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'service' : 'services'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <article
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="group bg-white border border-slate-200 hover:border-[#0A2540]/40 rounded-lg overflow-hidden flex flex-col cursor-pointer transition-colors"
            >
              {service.image ? (
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackLabel={service.title}
                  />
                </div>
              ) : (
                <div className="h-2 bg-[#0A2540] group-hover:bg-[#F97316] transition-colors" />
              )}

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {service.category} · {service.duration}
                  </span>
                  <span className="font-semibold text-[#0A2540] tabular-nums">
                    From {service.startingPrice}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                  {service.number} {service.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                    Service Details
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Emergency Repair Callout */}
        <div className="mt-16 bg-[#F8FAFC] border border-slate-200 rounded-lg p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0A2540]">
              Have a mixed punch list or urgent repair?
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Bundle plumbing, electrical, drywall, and carpentry items into a single Half-Day Pro
              visit—or call directly for priority same-day dispatch.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="tel:+15125550194"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A2540] border border-slate-300 hover:border-[#0A2540] rounded-md transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
              {BUSINESS_INFO.phone}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Book Multi-Trade Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
