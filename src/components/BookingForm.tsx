import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Clock } from 'lucide-react';
import { SERVICES, PRICING_TIERS } from '../data/handyData';
import { BookingRecord } from '../types';

interface BookingFormProps {
  initialService?: string;
  initialPlan?: string;
  onSubmitted: (booking: BookingRecord) => void;
  darkSurface?: boolean;
  compact?: boolean;
}

const TIME_WINDOWS = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '1:00 PM – 3:00 PM',
  '3:00 PM – 5:00 PM',
];

function getTomorrowIso() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function BookingForm({
  initialService = '',
  initialPlan = '',
  onSubmitted,
  darkSurface = false,
  compact = false,
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [plan, setPlan] = useState(initialPlan || PRICING_TIERS[1].name);
  const [preferredDate, setPreferredDate] = useState(getTomorrowIso());
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [urgency, setUrgency] = useState<'Standard' | 'Priority Same-Day'>('Standard');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialPlan) setPlan(initialPlan);
  }, [initialPlan]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!compact && address.trim().length < 5) {
      nextErrors.address = 'Please enter your street address or neighborhood.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: BookingRecord = {
      id: `HB-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim() || 'Austin Area (to confirm)',
      service,
      plan,
      preferredDate,
      timeWindow,
      urgency,
      notes: notes.trim(),
    };

    onSubmitted(record);
    setConfirmed(record);
  };

  const handleReset = () => {
    setConfirmed(null);
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNotes('');
    setErrors({});
  };

  const labelClass = darkSurface
    ? 'block text-xs font-medium text-slate-200 mb-1.5'
    : 'block text-xs font-semibold text-[#0A2540] mb-1.5';

  const inputClass = (hasErr?: boolean) =>
    `w-full px-3.5 py-2.5 text-sm rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#F97316] ${
      darkSurface
        ? `bg-white text-[#0A2540] placeholder:text-slate-400 ${
            hasErr ? 'border-red-500' : 'border-white/20'
          }`
        : `bg-white text-[#0A2540] placeholder:text-slate-400 ${
            hasErr ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'
          }`
    }`;

  if (confirmed) {
    return (
      <div
        className={`rounded-lg p-6 sm:p-8 ${
          darkSurface ? 'bg-white text-[#0A2540]' : 'bg-[#F8FAFC] border border-slate-200 text-[#0A2540]'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-[#FFF7ED] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-xl font-bold text-[#0A2540]">
              Booking Request Received
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Reference <span className="font-semibold text-[#0A2540] tabular-nums">{confirmed.id}</span> · Our
              dispatch coordinator will confirm your exact technician arrival window within 2 hours.
            </p>
            <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-sm">
              <div>
                <dt className="text-slate-500 text-xs">Service</dt>
                <dd className="font-medium text-[#0A2540]">{confirmed.service}</dd>
              </div>
              <div>
                <dt className="text-slate-500 text-xs">Package</dt>
                <dd className="font-medium text-[#0A2540]">{confirmed.plan}</dd>
              </div>
              <div>
                <dt className="text-slate-500 text-xs">Preferred Window</dt>
                <dd className="font-medium text-[#0A2540] tabular-nums">
                  {confirmed.preferredDate} · {confirmed.timeWindow}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 text-xs">Contact</dt>
                <dd className="font-medium text-[#0A2540] tabular-nums">{confirmed.phone}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 px-4 py-2 text-sm font-semibold text-[#0A2540] border border-slate-300 hover:border-[#0A2540] rounded-md transition-colors cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`hb-name-${compact ? 'c' : 'f'}`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`hb-name-${compact ? 'c' : 'f'}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`hb-phone-${compact ? 'c' : 'f'}`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`hb-phone-${compact ? 'c' : 'f'}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(512) 555-0148"
            className={`${inputClass(Boolean(errors.phone))} tabular-nums`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`hb-email-${compact ? 'c' : 'f'}`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`hb-email-${compact ? 'c' : 'f'}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`hb-service-${compact ? 'c' : 'f'}`} className={labelClass}>
            Service Needed
          </label>
          <select
            id={`hb-service-${compact ? 'c' : 'f'}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass()}
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="hb-address" className={labelClass}>
              Street Address or Neighborhood *
            </label>
            <input
              id="hb-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="412 E Monroe St, South Congress"
              className={inputClass(Boolean(errors.address))}
            />
            {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
          </div>

          <div>
            <label htmlFor="hb-plan" className={labelClass}>
              Pricing Package
            </label>
            <select
              id="hb-plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className={inputClass()}
            >
              {PRICING_TIERS.map((tier) => (
                <option key={tier.id} value={tier.name}>
                  {tier.name} ({tier.flatPrice} · {tier.flatUnit})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`hb-date-${compact ? 'c' : 'f'}`} className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
              Preferred Date *
            </span>
          </label>
          <input
            id={`hb-date-${compact ? 'c' : 'f'}`}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={`${inputClass(Boolean(errors.preferredDate))} tabular-nums`}
          />
          {errors.preferredDate && <p className="mt-1 text-xs text-red-500">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor={`hb-window-${compact ? 'c' : 'f'}`} className={labelClass}>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
              Arrival Window
            </span>
          </label>
          <select
            id={`hb-window-${compact ? 'c' : 'f'}`}
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value)}
            className={`${inputClass()} tabular-nums`}
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <span className={labelClass}>Scheduling Priority</span>
          <div className="grid grid-cols-2 gap-3">
            {(['Standard', 'Priority Same-Day'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setUrgency(option)}
                className={`py-2.5 px-3 text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                  urgency === option
                    ? 'bg-[#0A2540] text-white border-[#0A2540]'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#0A2540]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`hb-notes-${compact ? 'c' : 'f'}`} className={labelClass}>
          Repair Details (Optional)
        </label>
        <textarea
          id={`hb-notes-${compact ? 'c' : 'f'}`}
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly describe your repair list, room, or fixture brand..."
          className={inputClass()}
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.99] rounded-md transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
      >
        {compact ? 'Request Free Quote' : 'Confirm Booking Request'}
      </button>

      <p className={`text-xs text-center ${darkSurface ? 'text-slate-300' : 'text-slate-500'}`}>
        No payment required now · Free estimate confirmation before work starts
      </p>
    </form>
  );
}
