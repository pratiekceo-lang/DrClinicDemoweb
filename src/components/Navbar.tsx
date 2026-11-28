import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_INFO, type PageId } from '../data/clinicData';
import { SparkleButton } from './SparkleButton';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[rgba(255,255,255,0.6)] backdrop-blur-[20px] backdrop-saturate-[180%] [-webkit-backdrop-filter:blur(20px)_saturate(180%)] transition-colors">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Logo and Allwani Dental */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden bg-white flex items-center justify-center shrink-0 shadow-2xs border border-[#dce9fb]">
            <img
              src="/assets/aistudio/d46888c4-a1ed-4290-acef-0896e4c0a72c-clean_5a79a053.png"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/aistudio/d46888c4-a1ed-4290-acef-0896e4c0a72c-clean_5a79a053.png';
              }}
              alt="Dr. Allwani's Dental Clinic Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="text-[16px] font-bold tracking-tight text-[#1d1d1f] whitespace-nowrap shrink-0">
            {CLINIC_INFO.brandName}
          </span>
        </button>

        {/* Center: Links (hidden below 768px / md) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 bg-[#f5f5f7]/60 p-1 rounded-full border border-[#d2d2d7]/40">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-[15px] font-medium px-[12px] py-[6px] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] ${
                  isActive
                    ? 'bg-[#e3efff] text-[#0071e3]'
                    : 'text-[#1d1d1f] hover:text-[#0071e3]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Book Appointment button + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <SparkleButton
            variant="primary"
            size="sm"
            onClick={onOpenBooking}
            className="hidden md:inline-flex rounded-full text-[14px] sm:text-[15px] px-4 py-2"
          >
            Book Appointment
          </SparkleButton>

          {/* Mobile Hamburger (below 768px / md) */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="w-10 h-10 rounded-full bg-white border border-[#dce9fb] flex items-center justify-center text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#dce9fb] px-6 py-4 space-y-1.5 shadow-lg"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-full text-[15px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#e3efff] text-[#0071e3]'
                      : 'text-[#1d1d1f] hover:bg-[#f5f5f7] hover:text-[#0071e3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
