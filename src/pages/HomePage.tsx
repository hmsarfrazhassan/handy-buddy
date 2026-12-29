import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Receipt,
  Award,
  CheckCircle2,
  Check,
  Phone,
  Star,
} from 'lucide-react';
import {
  ASSETS,
  BUSINESS_INFO,
  TRUST_METRICS,
  SERVICES,
  PROCESS_STEPS,
  PROJECTS,
  PRICING_TIERS,
  TESTIMONIALS,
  FAQS,
  SERVICE_AREAS,
} from '../data/handyData';
import { ResilientImage } from '../components/ResilientImage';
import { BookingForm } from '../components/BookingForm';
import { BookingRecord, PageRoute, TradeCategory } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onBookWithPlan: (planName?: string, serviceTitle?: string) => void;
  onBookingCreated: (booking: BookingRecord) => void;
  onSelectProject: (projectId: string) => void;
}

const TRADE_FILTERS: TradeCategory[] = ['All', 'Plumbing', 'Electrical', 'Carpentry', 'General'];

export function HomePage({
  onNavigate,
  onSelectService,
  onBookWithPlan,
  onBookingCreated,
  onSelectProject,
}: HomePageProps) {
  const [tradeFilter, setTradeFilter] = useState<TradeCategory>('All');
  const [pricingMode, setPricingMode] = useState<'flat' | 'annual'>('flat');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const visibleServices =
    tradeFilter === 'All' ? SERVICES : SERVICES.filter((s) => s.category === tradeFilter);

  return (
    <div className="bg-white text-[#0A2540]">
      {/* 1. Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
          <div className="absolute inset-0">
            <ResilientImage
              src={ASSETS.heroHandyman}
              alt="Smiling professional Handy Buddy technician in a bright renovated kitchen"
              className="w-full h-full object-cover object-right lg:object-[72%_center]"
              fallbackLabel="Licensed Home Repair & Handyman Specialists"
              priority
            />
            {/* Measured gradient scrim keeping left headline crisp and right subject bright */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/88 to-white/15 lg:to-transparent" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 w-full">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#F97316]">
                Licensed Home Repair · Greater Austin
              </p>
              <h1 className="mt-4 font-display font-bold text-[#0A2540] leading-[1.08] tracking-tight text-[clamp(2.35rem,4.5vw,3.85rem)]">
                Reliable home repairs done right the first time
              </h1>
              <p className="mt-5 text-base lg:text-lg text-slate-700 leading-relaxed max-w-lg">
                From leaking faucets and electrical upgrades to custom shelving and full punch
                lists, one background-checked technician handles it cleanly with upfront pricing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                >
                  Book a Handyman
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#0A2540] hover:text-[#F97316] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Services
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Trust & Proof Strip directly below hero */}
        <div className="bg-[#0A2540] text-white">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {TRUST_METRICS.map((metric) => (
                <div key={metric.label} className="border-t border-white/15 pt-4 lg:border-t-0 lg:pt-0 lg:first:border-l-0 lg:border-l lg:border-white/15 lg:pl-8 lg:first:pl-0">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Asymmetric Bento Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24" id="services">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F97316]">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              Skilled multi-trade repairs under one roof
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Stop coordinating separate contractors for every room. Select a trade below to inspect
              included tasks, starting rates, and workmanship guarantees.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full shrink-0"
            role="tablist"
            aria-label="Filter services by trade"
          >
            {TRADE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={tradeFilter === cat}
                onClick={() => setTradeFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tradeFilter === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="group bg-white border border-slate-200 hover:border-[#0A2540]/40 rounded-lg overflow-hidden flex flex-col cursor-pointer transition-colors duration-200"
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

                <h3 className="mt-3 font-display text-xl font-bold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                  {service.number} {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                    View Scope &amp; Rates
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. How It Works (3-Step Process) */}
      <section className="bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="max-w-xl mb-12">
            <p className="text-sm font-semibold text-[#F97316]">
              Simple Process
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              How Handy Buddy works from booking to sign-off
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="pt-6 border-t-2 border-[#0A2540]">
                <span className="font-display text-4xl font-bold text-[#F97316] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0A2540]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About / Why Choose Us (2-Column items-stretch split) */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <div className="rounded-lg overflow-hidden bg-slate-100 min-h-[340px]">
            <ResilientImage
              src={ASSETS.team}
              alt="Three friendly Handy Buddy technicians wearing navy uniforms with orange lanyards"
              className="w-full h-full object-cover"
              fallbackLabel="Our Licensed Home Repair Team"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#F97316]">
              Why Homeowners Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              Punctual craftsmen who treat your home with respect
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every Handy Buddy technician is a full-time, background-checked employee trained
              across multiple trades—not an anonymous marketplace subcontractor. We arrive in
              marked vans with drop cloths, calibrated tools, and common replacement hardware.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A2540]">Licensed &amp; Insured</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    $2M general liability coverage and vetted full-time staff.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Receipt className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A2540]">Upfront Pricing</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Written estimate approved before any work or parts purchase begins.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A2540]">12-Month Guarantee</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Every repair and fixture install backed in writing for one full year.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A2540]">Spotless Cleanup</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Boot covers, floor protection, and HEPA vacuuming on every visit.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540] hover:text-[#F97316] border-b-2 border-[#F97316] pb-1 transition-colors cursor-pointer"
              >
                Meet Our Technicians
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Completed Projects */}
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#F97316]">
                Recent Work
              </p>
              <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Completed projects across local neighborhoods
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Lead Project */}
            {PROJECTS[0] && (
              <article
                onClick={() => onSelectProject(PROJECTS[0].id)}
                className="lg:col-span-7 group relative rounded-lg overflow-hidden cursor-pointer bg-[#133558] min-h-[380px] flex flex-col justify-end"
              >
                <ResilientImage
                  src={PROJECTS[0].image}
                  alt={PROJECTS[0].imageAlt || PROJECTS[0].title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel={PROJECTS[0].title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/60 to-transparent" />
                <div className="relative p-8">
                  <p className="text-xs text-slate-200 tabular-nums">
                    {PROJECTS[0].category} · {PROJECTS[0].neighborhood} · {PROJECTS[0].duration} ·{' '}
                    {PROJECTS[0].investment}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#F97316] transition-colors">
                    {PROJECTS[0].title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-200 max-w-xl leading-relaxed">
                    {PROJECTS[0].summary}
                  </p>
                </div>
              </article>
            )}

            {/* Side Stacked Case Studies */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {PROJECTS.slice(1, 3).map((project) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project.id)}
                  className="group flex-1 bg-[#133558] border border-white/10 hover:border-[#F97316]/60 rounded-lg p-6 flex flex-col justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <p className="text-xs text-slate-300 tabular-nums">
                      {project.category} · {project.neighborhood} · {project.duration}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#F97316] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{project.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
                    <span className="font-semibold text-white tabular-nums">
                      Total: {project.investment}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#F97316] font-semibold">
                      Inspect
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pricing Packages Preview */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#F97316]">
              Straightforward Rates
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              Clear pricing before we lift a tool
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPricingMode('flat')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                pricingMode === 'flat' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-600'
              }`}
            >
              One-Time Visit
            </button>
            <button
              type="button"
              onClick={() => setPricingMode('annual')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                pricingMode === 'annual' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-600'
              }`}
            >
              Home Care Member
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = pricingMode === 'flat' ? tier.flatPrice : tier.annualPrice;
            const unit = pricingMode === 'flat' ? tier.flatUnit : tier.annualUnit;
            return (
              <div
                key={tier.id}
                className={`rounded-lg p-8 flex flex-col ${
                  tier.recommended
                    ? 'bg-[#0A2540] text-white border border-[#0A2540]'
                    : 'bg-white text-[#0A2540] border border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                  {tier.recommended && (
                    <span className="text-xs font-semibold text-[#F97316]">Most Popular</span>
                  )}
                </div>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    tier.recommended ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {tier.subtitle}
                </p>

                <div className="mt-6 pb-6 border-b border-current/15">
                  <span className="font-display text-4xl font-bold tabular-nums">{price}</span>
                  <span
                    className={`block mt-1 text-xs tabular-nums ${
                      tier.recommended ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {unit}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className={tier.recommended ? 'text-slate-200' : 'text-slate-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onBookWithPlan(tier.name)}
                  className={`mt-8 w-full py-3 px-5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    tier.recommended
                      ? 'bg-[#F97316] hover:bg-[#EA580C] text-white'
                      : 'bg-[#0A2540] hover:bg-[#133558] text-white'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          Looking for individual fixture prices?{' '}
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="font-semibold text-[#F97316] hover:text-[#EA580C] underline underline-offset-4 cursor-pointer"
          >
            View full itemized rate menu
          </button>
        </p>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="max-w-xl mb-12">
            <p className="text-sm font-semibold text-[#F97316]">
              Homeowner Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540]">
              Trusted by neighbors who want repairs done cleanly
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#F97316]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#F97316]" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
                </div>

                <footer className="mt-6 pt-4 border-t border-slate-100">
                  <p className="font-semibold text-sm text-[#0A2540]">{review.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {review.role} · {review.neighborhood} · {review.serviceUsed}
                  </p>
                  <p className="text-xs font-medium text-[#F97316] mt-2 tabular-nums">
                    {review.outcome}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Service Areas + FAQ Accordion */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#F97316]">
              Service Coverage
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540]">
              Neighborhoods we serve daily
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Our technicians operate stocked service vans within a 25-mile radius of central Austin
              with zero travel surcharges inside city limits.
            </p>

            <ul className="mt-7 grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-[#0A2540]">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-sm font-semibold text-[#F97316]">
                  Common Questions
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2540]">
                  Quick answers before booking
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="text-sm font-semibold text-[#0A2540] hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                All FAQs
              </button>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQS.slice(0, 4).map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="font-semibold text-base text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F97316]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 text-sm text-slate-600 leading-relaxed max-w-2xl">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Main CTA Banner & Instant Quote Form */}
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#F97316]">
                Ready When You Are
              </p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Request your handyman visit in under two minutes
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Send over your repair list and preferred day. A real dispatch coordinator reviews
                every request and confirms your upfront estimate before arrival.
              </p>

              <div className="mt-8 pt-8 border-t border-white/15">
                <p className="text-xs text-slate-300">Need same-day help by phone?</p>
                <a
                  href="tel:+15125550194"
                  className="mt-2 inline-flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-white hover:text-[#F97316] transition-colors tabular-nums"
                >
                  <Phone className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
                  {BUSINESS_INFO.phone}
                </a>
                <p className="mt-2 text-xs text-slate-400">{BUSINESS_INFO.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#133558] border border-white/10 rounded-lg p-6 sm:p-8">
              <BookingForm
                onSubmitted={onBookingCreated}
                darkSurface
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
