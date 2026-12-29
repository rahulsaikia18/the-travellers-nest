import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS, WHATSAPP_URL } from '../data/siteConfig';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-32 bg-ivory text-charcoal">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-terracotta font-medium">
              05 · Guest Information
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.1] text-forest">
              Frequently Asked <span className="italic">Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Essential details about staying at The Traveller’s Nest in Dhakuakhana, Lakhimpur,
              Assam. For availability, room options, and pricing, reach out directly on WhatsApp.
            </p>
            <div className="pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs uppercase tracking-[0.2em] font-medium text-forest"
              >
                Ask a Question on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 divide-y divide-forest/15 border-t border-b border-forest/15">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-forest group-hover:text-terracotta transition-colors">
                      {item.question}
                    </h3>
                    <span className="mt-1 p-1 text-forest shrink-0" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-4 text-sm sm:text-base text-charcoal-muted leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
