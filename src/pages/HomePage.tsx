import { useState } from 'react';
import { ArrowRight, ClipboardCheck, Gem, HeartHandshake, ShieldCheck, Smile } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  HERO_SLIDES,
  PHILOSOPHY_PILLARS,
  TRUST_HIGHLIGHTS,
  type PageId,
} from '../data/clinicData';
import {
  HeroStudioArtwork,
  PhilosophyCardArtwork,
  ServiceIllustration,
} from '../components/ClinicVisuals';
import { SparkleButton } from '../components/SparkleButton';
import { TreatmentLottie } from '../components/TreatmentLottie';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onBookService: (serviceId?: string) => void;
}

const TRUST_ICONS = [HeartHandshake, ShieldCheck, ClipboardCheck];
const HERO_HIGHLIGHT_ICONS = [ShieldCheck, Gem, Smile];

export function HomePage({ onNavigate, onBookService }: HomePageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentHero = HERO_SLIDES[activeSlide];
  const featuredServices = [
    DENTAL_SERVICES.find((s) => s.id === 'painless-endodontics') || DENTAL_SERVICES[5],
    DENTAL_SERVICES.find((s) => s.id === 'ceramic-implants') || DENTAL_SERVICES[2],
    DENTAL_SERVICES.find((s) => s.id === 'enamel-whitening') || DENTAL_SERVICES[1],
    DENTAL_SERVICES.find((s) => s.id === 'porcelain-veneers') || DENTAL_SERVICES[4],
  ];

  return (
    <div className="space-y-20 pb-8 bg-[#fbfbfd]">
      {/* 1. Asymmetric Hero Section + Floating White Trust Bar */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4 py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHero.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <p className="text-xs font-semibold text-[#0071e3]">
                  {CLINIC_INFO.doctorName} · {currentHero.badgeLabel}
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[#1d1d1f]">
                  {currentHero.headlineTop}{' '}
                  <span className="font-[family-name:var(--font-display)] text-[#0071e3] block mt-1">
                    {currentHero.headlineAccent}
                  </span>
                </h1>

                {currentHero.highlights ? (
                  <>
                    <p className="text-xl sm:text-2xl text-[#1d1d1f] leading-snug max-w-md">
                      {currentHero.subtitleLead}
                      <br />
                      <span className="font-bold">{currentHero.subtitleStrong}</span>
                    </p>
                    <div className="grid grid-cols-3 divide-x divide-[#e5e5ea] max-w-md pt-1">
                      {currentHero.highlights.map((label, i) => {
                        const HighlightIcon = HERO_HIGHLIGHT_ICONS[i];
                        return (
                          <div key={label} className={`flex items-center gap-2 ${i > 0 ? 'pl-3' : 'pr-3'}`}>
                            <HighlightIcon className="w-5 h-5 shrink-0 text-[#3a3a3c]" strokeWidth={1.6} />
                            <span className="text-xs sm:text-[14px] leading-tight text-[#3a3a3c]">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-base text-[#3a3a3c] leading-relaxed max-w-md">
                    {currentHero.subtitle}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <SparkleButton
                size="lg"
                onClick={() => onBookService()}
                className="whitespace-nowrap rounded-full"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </SparkleButton>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-sm font-semibold text-[#1d1d1f] hover:text-[#0071e3] transition-colors cursor-pointer whitespace-nowrap border border-[#d2d2d7]"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Minimal Carousel Controls */}
            <div className="flex items-center gap-2.5 pt-2" role="tablist" aria-label="Clinic focus slides">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View highlight: ${slide.badgeLabel}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isActive ? 'w-7 bg-[#0071e3]' : 'w-2 bg-[#d2d2d7] hover:bg-[#0071e3]/60'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Arch Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <HeroStudioArtwork activeSlide={activeSlide} />
          </motion.div>
        </div>

        {/* Floating White 3-Column Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 -mt-6 sm:-mt-8 mx-auto max-w-[1040px] bg-white rounded-2xl border border-[#d2d2d7] shadow-sm px-6 py-5 sm:px-8 sm:py-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#f5f5f7]">
            {TRUST_HIGHLIGHTS.map((item, idx) => {
              const IconComponent = TRUST_ICONS[idx];
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 ${idx > 0 ? 'pt-4 md:pt-0 md:pl-6' : ''}`}
                >
                  <div className="w-11 h-11 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] flex items-center justify-center text-[#0071e3] shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1d1d1f]">{item.title}</p>
                    <p className="text-xs text-[#3a3a3c] mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 2. Featured Services Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2 text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 sm:w-16 bg-[#d2d2d7]" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
              Popular Treatments
            </h2>
            <span className="h-px w-10 sm:w-16 bg-[#d2d2d7]" aria-hidden="true" />
          </div>
          <p className="text-sm text-[#3a3a3c] max-w-md mx-auto">
            Interactive digital previews illustrating Dr. Vikas Allwani’s conservative, tooth-preserving protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white rounded-2xl border border-[#d2d2d7] p-3.5 flex flex-col justify-between shadow-2xs hover:shadow-[0_0_30px_rgba(0,113,227,0.45)] hover:border-[#0071e3] transition-all duration-300 cursor-pointer"
            >
              <div>
                <TreatmentLottie
                  serviceId={service.id}
                  visualVariant={service.visualVariant}
                  title={service.title}
                />
                <div className="pt-4 px-1 space-y-1.5">
                  <p className="text-xs text-[#3a3a3c]">
                    {service.category} · {service.duration}
                  </p>
                  <h3 className="text-base font-bold text-[#1d1d1f] leading-snug min-h-[2.75rem]">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#3a3a3c] leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              <div className="pt-4 px-1 flex items-center justify-between gap-2 mt-2 border-t border-[#f5f5f7]">
                <span className="text-xs text-[#3a3a3c]">
                  Consultation available
                </span>
                <SparkleButton
                  variant="compact"
                  size="sm"
                  onClick={() => onBookService(service.id)}
                  showIcon={false}
                  className="rounded-full"
                >
                  Book Visit →
                </SparkleButton>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* 3. Alternate Section Philosophy Banner */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0071e3] rounded-3xl p-7 sm:p-10 lg:p-12 text-[#1d1d1f] shadow-sm border border-black"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#000000]">
                Restore Your Smile With Calm Precision
              </h2>
              <p className="text-sm sm:text-base text-[#000000] font-normal leading-relaxed">
                Led by {CLINIC_INFO.doctorName}, our studio replaces rushed clinic queues with quiet 45-minute appointments, transparent options, and enamel-preserving care.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0071e3] hover:bg-[#f5f5f7] text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <span>Meet Dr. Vikas Allwani</span>
                  <ArrowRight className="w-4 h-4 text-[#0071e3]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl overflow-hidden bg-[#eaf3ff] text-[#1d1d1f] shadow-2xs border border-white/20 flex flex-col"
                >
                  {idx === 0 ? (
                    <div className="w-full h-36 overflow-hidden relative bg-[#d4e6ff]">
                      <img
                        src="/assets/aistudio/image_fab5c5ae.png"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/aistudio/image_fab5c5ae.png';
                        }}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : idx === 1 ? (
                    <div className="w-full h-36 overflow-hidden relative bg-[#d4e6ff]">
                      <img
                        src="/assets/aistudio/image_6abe59c9.png"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/aistudio/image_6abe59c9.png';
                        }}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-36 overflow-hidden relative bg-[#d4e6ff]">
                      <img
                        src="/assets/aistudio/image_d6db9c33.png"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/aistudio/image_d6db9c33.png';
                        }}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="p-4 text-center space-y-0.5 bg-[#eaf3ff]">
                    <span className="inline-block w-6 h-0.5 bg-[#0071e3] rounded-full mb-1" aria-hidden="true" />
                    <p className="text-xs text-[#000000]">0{idx + 1}</p>
                    <p className="text-sm font-bold text-[#000000] leading-snug">
                      {pillar.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
