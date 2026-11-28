import { useState } from 'react';
import { ChevronDown, MessageCircle, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_FAQS, CLINIC_INFO, type FaqCategory, type PageId } from '../data/clinicData';
import { buildWhatsAppUrl, filterFaqs } from '../utils/booking';
import { SparkleButton } from '../components/SparkleButton';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
  onBookService: () => void;
}

const FAQ_CATEGORIES: (FaqCategory | 'All')[] = [
  'All',
  'Appointments',
  'Treatments',
  'Comfort & Safety',
  'Pricing & Care',
];

export function FaqPage({ onNavigate, onBookService }: FaqPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(CLINIC_FAQS[0].id);

  const visibleFaqs = filterFaqs(CLINIC_FAQS, selectedCategory, searchQuery);
  const whatsappUrl = buildWhatsAppUrl(
    CLINIC_INFO.phoneRaw,
    'Hello Dr. Vikas Allwani’s clinic, I have a question before booking my dental visit.',
  );

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-12 space-y-10 bg-[#fbfbfd]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="space-y-3"
      >
        <p className="text-xs font-semibold text-[#0071e3]">Frequently Asked Questions</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] leading-tight">
          Clear Answers Before{' '}
          <span className="font-[family-name:var(--font-display)] text-[#0071e3]">
            Your Visit
          </span>
        </h1>
        <p className="text-base text-[#3a3a3c] leading-relaxed max-w-2xl">
          Everything you need to know about scheduling, comfort protocols, sterilization, and transparent treatment estimates at {CLINIC_INFO.brandName}.
        </p>
      </motion.div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#f5f5f7] p-1 rounded-full border border-[#d2d2d7]" role="tablist" aria-label="Filter FAQ topics">
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0071e3] text-white shadow-xs'
                    : 'text-[#3a3a3c] hover:text-[#1d1d1f]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#3a3a3c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions..."
            aria-label="Search frequently asked questions"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/70 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
          />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3" data-testid="faq-accordion-list">
        {visibleFaqs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#d2d2d7] p-8 text-center space-y-2">
            <p className="font-bold text-[#1d1d1f]">No matching questions</p>
            <p className="text-sm text-[#3a3a3c]">
              Try a different keyword or ask our clinic team directly via WhatsApp.
            </p>
          </div>
        ) : (
          visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#f5f5f7]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-[#0071e3]">{faq.category}</span>
                    <p className="text-base font-bold text-[#1d1d1f] leading-snug">
                      {faq.question}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#3a3a3c] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0071e3]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm text-[#3a3a3c] leading-relaxed border-t border-[#f5f5f7]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

      {/* Still Have Questions Banner */}
      <div className="bg-[#f5f5f7] rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border border-[#d2d2d7]">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#1d1d1f]">Have a specific clinical question?</h2>
          <p className="text-sm text-[#3a3a3c]">
            Message Dr. Vikas Allwani’s front desk on WhatsApp or send us an inquiry.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 rounded-full bg-white border border-[#d2d2d7] hover:border-[#0071e3] text-[#1d1d1f] text-sm font-semibold transition-colors cursor-pointer"
          >
            Contact Page
          </button>
          <SparkleButton
            size="md"
            onClick={onBookService}
            className="rounded-full"
          >
            Book Appointment
          </SparkleButton>
        </div>
      </div>
    </div>
  );
}
