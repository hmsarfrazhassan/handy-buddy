import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_TIERS, FLAT_RATE_MENU } from '../data/handyData';

interface PricingPageProps {
  onBookWithPlan: (planName: string, serviceTitle?: string) => void;
}

export function PricingPage({ onBookWithPlan }: PricingPageProps) {
  const [mode, setMode] = useState<'flat' | 'annual'>('flat');
  const [rateFilter, setRateFilter] = useState<string>('All');

  const categories = ['All', 'Plumbing', 'Electrical', 'Carpentry', 'General'];
  const visibleRates =
    rateFilter === 'All'
      ? FLAT_RATE_MENU
      : FLAT_RATE_MENU.filter((row) => row.category === rateFilter);

  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            Pricing &amp; Packages
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Upfront rates with zero hidden trip fees
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Choose a dedicated time block for multi-item lists or check typical flat-rate estimates
            for common individual repairs below.
          </p>
        </div>
      </section>

      {/* Tier Cards */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540]">
            Labor Packages
          </h2>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMode('flat')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'flat' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-600'
              }`}
            >
              One-Time Visit
            </button>
            <button
              type="button"
              onClick={() => setMode('annual')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'annual' ? 'bg-white text-[#0A2540] shadow-xs' : 'text-slate-600'
              }`}
            >
              Home Care Member
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = mode === 'flat' ? tier.flatPrice : tier.annualPrice;
            const unit = mode === 'flat' ? tier.flatUnit : tier.annualUnit;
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
                    <span className="text-xs font-semibold text-[#F97316]">Recommended</span>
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
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className={tier.recommended ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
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

        {/* Itemized Flat-Rate Menu */}
        <div className="mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#F97316]">
                Rate Menu
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A2540]">
                Typical flat-rate labor estimates
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRateFilter(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    rateFilter === cat
                      ? 'bg-[#0A2540] text-white'
                      : 'text-slate-600 hover:text-[#0A2540]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-6">Common Task</th>
                    <th className="py-3.5 px-6">Trade</th>
                    <th className="py-3.5 px-6">Typical Time</th>
                    <th className="py-3.5 px-6">Labor Range</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {visibleRates.map((row) => (
                    <tr key={row.service} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-4 px-6 font-medium text-[#0A2540]">{row.service}</td>
                      <td className="py-4 px-6 text-slate-600">{row.category}</td>
                      <td className="py-4 px-6 text-slate-600 tabular-nums">{row.typicalTime}</td>
                      <td className="py-4 px-6 font-semibold text-[#0A2540] tabular-nums">
                        {row.estimate}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onBookWithPlan('Standard Repair', row.service)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:text-[#EA580C] whitespace-nowrap cursor-pointer"
                        >
                          Book
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Estimates cover standard labor only. Fixtures and specialized replacement parts are
            billed transparently at exact store receipt cost when supplied by Handy Buddy.
          </p>
        </div>
      </section>
    </div>
  );
}
