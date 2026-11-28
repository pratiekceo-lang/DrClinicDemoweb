import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { type PageId } from './data/clinicData';
import { type Appointment } from './utils/booking';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { ScrollProgress } from './components/ScrollProgress';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';

const STORAGE_KEY = 'allwani_dental_appointments_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [appointments]);

  // Scroll spy to update navbar active state as user scrolls through sections (when on home)
  useEffect(() => {
    if (activePage !== 'home') return;
    const handleScroll = () => {
      const sectionIds: PageId[] = ['home', 'about', 'services', 'testimonials', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 240;

      for (const id of sectionIds) {
        const el = document.getElementById(`section-${id}`);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActivePage(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page === 'booking') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(`section-${page}`);
    if (element) {
      const yOffset = -72; // sticky navbar offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setActivePage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateAppointment = (apt: Appointment) => {
    setAppointments((prev) => [apt, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: 'Cancelled' } : apt)),
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF5EE] text-[#2E1E14]">
        <ScrollProgress />
        <Navbar
          currentPage={activePage}
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        <main className="flex-1">
          {activePage === 'booking' ? (
            <BookingPage
              preselectedServiceId={preselectedServiceId}
              appointments={appointments}
              onCreateAppointment={handleCreateAppointment}
              onCancelAppointment={handleCancelAppointment}
              onBackToHome={() => handleNavigate('home')}
            />
          ) : (
            <div className="space-y-24 pb-8">
              <div id="section-home" className="scroll-mt-24">
                <HomePage onNavigate={handleNavigate} onBookService={handleOpenBooking} />
              </div>

              <div id="section-about" className="scroll-mt-24 pt-8 border-t border-[#E6DACB]">
                <AboutPage onNavigate={handleNavigate} onBookService={() => handleOpenBooking()} />
              </div>

              <div id="section-services" className="scroll-mt-24 pt-8 border-t border-[#E6DACB]">
                <ServicesPage onBookService={handleOpenBooking} />
              </div>

              <div id="section-testimonials" className="scroll-mt-24 pt-8 border-t border-[#E6DACB]">
                <TestimonialsPage onBookService={() => handleOpenBooking()} />
              </div>

              <div id="section-faq" className="scroll-mt-24 pt-8 border-t border-[#E6DACB]">
                <FaqPage onNavigate={handleNavigate} onBookService={() => handleOpenBooking()} />
              </div>

              <div id="section-contact" className="scroll-mt-24 pt-8 border-t border-[#E6DACB]">
                <ContactPage onBookService={() => handleOpenBooking()} />
              </div>
            </div>
          )}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        <WhatsAppFloatingButton />
      </div>
    </MotionConfig>
  );
}
