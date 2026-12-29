import { ArrowLeft, ArrowRight, Check, ShieldCheck, Clock, DollarSign } from 'lucide-react';
import { SERVICES } from '../data/handyData';
import { ResilientImage } from '../components/ResilientImage';
import { PageRoute } from '../types';

interface ServiceDetailPageProps {
  serviceId: string;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceDetailPage({
  serviceId,
  onNavigate,
  onSelectService,
  onBookService,
}: ServiceDetailPageProps) {
  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-14 lg:py-18">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services
          </button>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F97316]">
                {service.category} Service
              </p>
              <h1 className="mt-2 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white">
                {service.title}
              </h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookService(service.title)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              Book This Service
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-12">
            {service.image && (
              <div className="rounded-lg overflow-hidden bg-slate-100 aspect-[16/10]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={service.title}
                  priority
                />
              </div>
            )}

            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A2540]">
                What&apos;s Included
              </h2>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 bg-[#F8FAFC] border border-slate-200 rounded-md text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A2540]">
                Our Service Steps
              </h2>
              <div className="mt-6 space-y-6">
                {service.process.map((step, index) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-5 pb-6 border-b border-slate-200 last:border-b-0"
                  >
                    <span className="font-display text-2xl font-bold text-[#F97316] tabular-nums shrink-0 w-9">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0A2540]">{step.step}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Summary */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-7">
              <h3 className="font-display text-xl font-bold text-[#0A2540]">Service Summary</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <dt className="flex items-center gap-2 text-slate-600">
                    <DollarSign className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                    Starting Rate
                  </dt>
                  <dd className="font-bold text-[#0A2540] tabular-nums">{service.startingPrice}</dd>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <dt className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                    Typical Duration
                  </dt>
                  <dd className="font-semibold text-[#0A2540] tabular-nums">{service.duration}</dd>
                </div>
                <div className="flex items-start gap-2.5 pt-1 text-xs text-slate-600 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{service.warrantyNote}</span>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onBookService(service.title)}
                className="mt-6 w-full py-3 px-5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer"
              >
                Schedule {service.category} Visit
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg p-6">
              <h3 className="font-display text-base font-bold text-[#0A2540] mb-4">
                Other Popular Trades
              </h3>
              <ul className="divide-y divide-slate-100">
                {related.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService(item.id)}
                      className="w-full py-3 flex items-center justify-between text-left text-sm font-medium text-slate-700 hover:text-[#F97316] transition-colors cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
