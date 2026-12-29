import { Phone, Mail, MapPin, Clock, Trash2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/handyData';
import { BookingForm } from '../components/BookingForm';
import { BookingRecord } from '../types';

interface BookingPageProps {
  initialService?: string;
  initialPlan?: string;
  bookings: BookingRecord[];
  onBookingCreated: (booking: BookingRecord) => void;
  onCancelBooking: (id: string) => void;
}

export function BookingPage({
  initialService,
  initialPlan,
  bookings,
  onBookingCreated,
  onCancelBooking,
}: BookingPageProps) {
  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            Book &amp; Contact
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Schedule your handyman visit
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Pick your preferred day and arrival window below. No credit card is required to hold a
            slot—we confirm your exact estimate before any work begins.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-2xl font-bold text-[#0A2540] mb-6">
              Appointment Details
            </h2>
            <BookingForm
              initialService={initialService}
              initialPlan={initialPlan}
              onSubmitted={onBookingCreated}
            />
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#0A2540] text-white rounded-lg p-7 space-y-5">
              <h2 className="font-display text-xl font-bold">Direct Dispatch</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                For urgent active leaks, tripping breakers, or same-day lock issues, call our
                dispatch desk directly.
              </p>

              <ul className="space-y-4 pt-3 border-t border-white/15 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href="tel:+15125550194"
                    className="font-semibold text-white hover:text-[#F97316] tabular-nums"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-slate-200 hover:text-[#F97316] break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-slate-200">{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-slate-200">{BUSINESS_INFO.hours}</span>
                </li>
              </ul>
            </div>

            {/* Saved Requests (persisted in localStorage) */}
            {bookings.length > 0 && (
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-6">
                <h3 className="font-display text-base font-bold text-[#0A2540]">
                  Your Recent Requests ({bookings.length})
                </h3>
                <ul className="mt-4 divide-y divide-slate-200">
                  {bookings.map((item) => (
                    <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0A2540] truncate">
                            {item.service}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                            {item.id} · {item.preferredDate}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {item.timeWindow} · {item.urgency}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(item.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                          aria-label={`Remove request ${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
