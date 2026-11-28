import { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { DENTAL_SERVICES, type ServiceCategory } from '../data/clinicData';
import { filterServices } from '../utils/booking';
import { ServiceIllustration } from '../components/ClinicVisuals';
import { SparkleButton } from '../components/SparkleButton';

interface ServicesPageProps {
  onBookService: (serviceId: string) => void;
}

const CATEGORIES: (ServiceCategory | 'All')[] = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

export function ServicesPage({ onBookService }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleServices = filterServices(DENTAL_SERVICES, selectedCategory, searchQuery);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-10 bg-[#fbfbfd] border-2 border-black rounded-3xl">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="max-w-2xl space-y-3"
      >
        <p className="text-xs font-semibold text-[#0071e3]">Clinical Services</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] leading-tight">
          Comprehensive Care Tailored to{' '}
          <span className="font-[family-name:var(--font-display)] text-[#0071e3]">
            Your Comfort
          </span>
        </h1>
        <p className="text-base text-[#3a3a3c] leading-relaxed">
          Every procedure at Dr. Vikas Allwani’s studio includes transparent fee guidance, digital diagnostics, and calm follow-up support.
        </p>
      </motion.div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[#d2d2d7]">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#f5f5f7] p-1 rounded-full border border-[#d2d2d7]" role="tablist" aria-label="Filter dental services by category">
          {CATEGORIES.map((category) => {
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

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#3a3a3c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search treatments..."
            aria-label="Search dental treatments"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/70 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
          />
        </div>
      </div>

      {/* Services Grid */}
      {visibleServices.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#d2d2d7] p-10 text-center space-y-3">
          <p className="text-lg font-bold text-[#1d1d1f]">No matching treatments found</p>
          <p className="text-sm text-[#3a3a3c]">
            Try clearing your search or selecting another clinical category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-full bg-[#0071e3] text-white text-xs font-semibold cursor-pointer shadow-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="services-grid">
          {visibleServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white rounded-2xl border border-[#d2d2d7] p-5 flex flex-col justify-between space-y-5 shadow-2xs hover:shadow-[0_0_30px_rgba(0,113,227,0.45)] hover:border-[#0071e3] transition-all duration-300 cursor-pointer"
            >
              <div className="space-y-4">
                <ServiceIllustration variant={service.visualVariant} serviceId={service.id} title={service.title} />
                <div className="space-y-2">
                  <p className="text-xs text-[#3a3a3c] tabular-nums">
                    {service.category} · {service.duration}
                  </p>
                  <h2 className="text-xl font-bold text-[#1d1d1f]">{service.title}</h2>
                  <p className="text-sm text-[#3a3a3c] leading-relaxed">{service.fullDesc}</p>
                </div>

                <ul className="space-y-1.5 pt-1">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#1d1d1f]">
                      <Check className="w-3.5 h-3.5 text-[#0071e3] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#f5f5f7] flex items-center justify-end">
                <SparkleButton
                  variant="primary"
                  size="sm"
                  onClick={() => onBookService(service.id)}
                  showIcon={true}
                  className="rounded-full"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </SparkleButton>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
