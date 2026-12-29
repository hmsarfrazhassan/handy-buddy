import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { ASSETS, TEAM_MEMBERS, SERVICE_AREAS, TRUST_METRICS } from '../data/handyData';
import { ResilientImage } from '../components/ResilientImage';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            About Handy Buddy
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Built to make hiring a handyman effortless and trustworthy
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Founded in 2014 by local tradespeople frustrated by missed arrival windows and vague
            invoices, Handy Buddy keeps home maintenance punctual, clean, and fairly priced.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <div className="rounded-lg overflow-hidden bg-slate-100 min-h-[340px]">
            <ResilientImage
              src={ASSETS.team}
              alt="Handy Buddy licensed technicians standing together in a bright workshop"
              className="w-full h-full object-cover"
              fallbackLabel="Handy Buddy Craftsmen Team"
              priority
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A2540]">
              Full-time craftsmen, never random gig contractors
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every technician on our roster passes a background check, brings verified trade
              credentials, and drives a stocked service van equipped with floor protection, drop
              cloths, and HEPA dust extraction.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Whether you need a single leaking valve fixed before guests arrive or a full day of
              shelf mounting and lighting upgrades, we show up in the promised window and stand
              behind every repair for 12 full months.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-slate-200">
              {TRUST_METRICS.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <p className="font-display text-3xl font-bold text-[#0A2540] tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Directory */}
      <section className="bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="max-w-xl mb-12">
            <p className="text-sm font-semibold text-[#F97316]">
              Our Technicians
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0A2540]">
              Meet the craftsmen who show up at your door
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-md bg-[#0A2540] text-white font-display font-bold text-lg flex items-center justify-center">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#0A2540]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#F97316] mt-0.5">{member.role}</p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                    <span>{member.license}</span>
                  </p>
                  <p>
                    {member.specialty} · {member.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas & CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F97316]">
              Service Areas
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0A2540]">
              Serving homes across Austin and neighboring suburbs
            </h2>
            <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-[#0A2540]">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0A2540] text-white rounded-lg p-8">
            <h3 className="font-display text-2xl font-bold">Ready to cross off your repair list?</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Book a standard visit or half-day crew online and receive your upfront quote before
              we start.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer"
            >
              Schedule a Visit
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
