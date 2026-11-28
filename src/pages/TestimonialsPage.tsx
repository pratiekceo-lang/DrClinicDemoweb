import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_INFO, PATIENT_TESTIMONIALS, type ServiceCategory } from '../data/clinicData';
import { SparkleButton } from '../components/SparkleButton';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface TestimonialsPageProps {
  onBookService: () => void;
}

const FILTER_OPTIONS: (ServiceCategory | 'All')[] = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

const AUTO_PLAY_MS = 5500;

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
};

export function TestimonialsPage({ onBookService }: TestimonialsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const [isHovering, setIsHovering] = useState(false);
  const isPlaying = isAutoPlaying && !isHovering;

  const filteredStories = PATIENT_TESTIMONIALS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory,
  );

  // Automatic carousel: advances every few seconds, pauses on hover/touch, restarts after manual navigation
  useEffect(() => {
    if (!isPlaying || filteredStories.length <= 1) return;
    const timeout = setTimeout(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % filteredStories.length);
    }, AUTO_PLAY_MS);
    return () => clearTimeout(timeout);
  }, [isPlaying, currentIndex, filteredStories.length]);

  const handleCategoryChange = (cat: ServiceCategory | 'All') => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredStories.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length);
  };

  const currentTestimonial = filteredStories[currentIndex] || filteredStories[0];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-12 bg-[#fbfbfd]">
      {/* Header + Contextual Proof Metrics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 space-y-3"
        >
          <p className="text-xs font-semibold text-[#0071e3]">Patient Testimonials</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] leading-tight">
            Stories of Calm Care &{' '}
            <span className="font-[family-name:var(--font-display)] text-[#0071e3]">
              Confident Smiles
            </span>
          </h1>
          <p className="text-base text-[#3a3a3c] leading-relaxed max-w-xl">
            Verified treatment experiences shared by patients treated personally by {CLINIC_INFO.doctorName} and Dr. Priyanka Allwani.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-5 bg-white rounded-2xl border border-[#d2d2d7] p-5 grid grid-cols-3 gap-4 text-center shadow-xs"
        >
          <div>
            <p className="text-2xl font-bold text-[#1d1d1f] tabular-nums">
              <AnimatedCounter value={4.9} decimals={1} suffix="/5" />
            </p>
            <p className="text-xs text-[#3a3a3c] mt-0.5">Patient Rating</p>
          </div>
          <div className="border-x border-[#f5f5f7]">
            <p className="text-2xl font-bold text-[#0071e3] tabular-nums">
              <AnimatedCounter value={640} suffix="+" />
            </p>
            <p className="text-xs text-[#3a3a3c] mt-0.5">Annual Visits</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#1d1d1f] tabular-nums">
              <AnimatedCounter value={98} suffix="%" />
            </p>
            <p className="text-xs text-[#3a3a3c] mt-0.5">On-Time Start</p>
          </div>
        </motion.div>
      </section>

      {/* Automatic Carousel Feature Banner */}
      <section
        onPointerEnter={(e) => e.pointerType === 'mouse' && setIsHovering(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setIsHovering(false)}
        onFocus={() => setIsHovering(true)}
        onBlur={() => setIsHovering(false)}
        className="bg-gradient-to-br from-white via-[#f5f5f7] to-[#eaf3ff] rounded-3xl border border-black p-6 sm:p-10 shadow-sm hover:shadow-[0_0_36px_rgba(0,113,227,0.45)] transition-all duration-300 relative overflow-hidden"
      >
        <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause automatic carousel' : 'Play automatic carousel'}
            className="w-9 h-9 rounded-full bg-white border border-[#d2d2d7] flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer shadow-2xs"
          >
            {isAutoPlaying ? <Pause className="w-4 h-4 text-[#0071e3]" /> : <Play className="w-4 h-4 ml-0.5 text-[#0071e3]" />}
          </button>
          <div className="flex items-center gap-1 bg-white border border-[#d2d2d7] px-3 py-1.5 rounded-full text-xs font-medium text-[#3a3a3c]">
            <span className="w-2 h-2 rounded-full bg-[#0071e3] animate-pulse" aria-hidden="true" />
            <span>{isAutoPlaying ? 'Auto-Scrolling' : 'Paused'}</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto pt-6 sm:pt-4 min-h-[220px] sm:min-h-[200px] flex flex-col justify-between">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`${currentTestimonial.id}-${currentIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              drag={filteredStories.length > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -450) nextSlide();
                else if (info.offset.x > 60 || info.velocity.x > 450) prevSlide();
              }}
              style={{ touchAction: 'pan-y' }}
              className="space-y-4 cursor-grab active:cursor-grabbing select-none"
            >
              <div className="flex items-center gap-1 text-[#FBBC04]" aria-label={`${currentTestimonial.rating} out of 5 stars`}>
                {Array.from({ length: currentTestimonial.rating }).map((_, sIdx) => (
                  <Star key={sIdx} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-lg sm:text-xl font-medium text-[#1d1d1f] leading-relaxed">
                “{currentTestimonial.outcomeQuote}”
              </p>

              <div>
                <p className="text-base font-bold text-[#1d1d1f]">{currentTestimonial.patientName}</p>
                <p className="text-xs text-[#3a3a3c] mt-0.5">
                  {currentTestimonial.treatment} · {currentTestimonial.visitDate} ({currentTestimonial.verifiedLabel})
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-[#d2d2d7]/60 mt-6">
            <div className="flex items-center gap-2">
              {filteredStories.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => {
                    setDirection(idx >= currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-10 bg-[#d2d2d7]' : 'w-2 bg-[#d2d2d7] hover:bg-[#0071e3]/60'
                  }`}
                >
                  {currentIndex === idx && (
                    <motion.span
                      key={`${currentIndex}-${isPlaying}`}
                      className="absolute inset-y-0 left-0 bg-[#0071e3] rounded-full"
                      initial={{ width: isPlaying ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: isPlaying ? AUTO_PLAY_MS / 1000 : 0, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white border border-[#d2d2d7] flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer shadow-2xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white border border-[#d2d2d7] flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer shadow-2xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#f5f5f7] p-1 rounded-full border border-[#d2d2d7] w-fit" role="tablist" aria-label="Filter patient testimonials by treatment">
        {FILTER_OPTIONS.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(category)}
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

      {/* Bottom Alternate CTA */}
      <section className="bg-[#f5f5f7] rounded-3xl p-8 sm:p-10 text-[#1d1d1f] border border-[#d2d2d7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold">Ready for an unhurried first visit?</h2>
          <p className="text-sm text-[#3a3a3c]">
            Book a 45-minute diagnostic consultation with {CLINIC_INFO.doctorName}.
          </p>
        </div>
        <SparkleButton
          variant="primary"
          size="lg"
          onClick={onBookService}
          className="whitespace-nowrap shrink-0 rounded-full"
        >
          <span>Book Appointment</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </SparkleButton>
      </section>
    </div>
  );
}
