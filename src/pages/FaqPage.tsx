import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS } from '../data/handyData';
import { PageRoute } from '../types';

interface FaqPageProps {
  onNavigate: (page: PageRoute) => void;
}

const FAQ_CATEGORIES = ['All', 'Booking', 'Pricing', 'Warranty', 'Emergency'] as const;

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const visible = FAQS.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div className="bg-white text-[#0A2540]">
      <section className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-sm font-semibold text-[#F97316]">
            Support &amp; FAQs
          </p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Straight answers about scheduling windows, upfront estimates, sourcing parts, and our
            12-month warranty coverage.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center mb-8">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-12 text-center border border-slate-200 rounded-lg bg-[#F8FAFC]">
            <p className="text-sm text-slate-600">No matching questions found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-3 text-sm font-semibold text-[#F97316] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {visible.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="text-xs font-medium text-[#F97316]">{faq.category}</span>
                      <span className="block mt-1 font-semibold text-base text-[#0A2540] group-hover:text-[#F97316] transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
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
        )}

        <div className="mt-14 bg-[#F8FAFC] border border-slate-200 rounded-lg p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0A2540]">Still have a question?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Send your repair details and our coordinator will reply directly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="px-5 py-3 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact Dispatch
          </button>
        </div>
      </section>
    </div>
  );
}
