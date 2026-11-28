import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO, type PageId } from '../data/clinicData';
import { buildWhatsAppUrl } from '../utils/booking';
import { SparkleButton } from './SparkleButton';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.phoneRaw, CLINIC_INFO.whatsappGreeting);

  const navigateAndScroll = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <footer className="border-t border-[#2c2c2e] bg-[#1d1d1f] text-[#fbfbfd] mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#2c2c2e]">
          <div className="md:col-span-4 space-y-3">
            <p className="text-lg font-bold text-[#fbfbfd]">{CLINIC_INFO.brandName}</p>
            <p className="text-sm text-[#c7c7cc] leading-relaxed max-w-xs">
              Calm, evidence-based dental care by {CLINIC_INFO.doctorName}. Designed around unhurried visits and lasting enamel health.
            </p>
            <div className="pt-1 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Clinic
              </a>
              <SparkleButton
                variant="primary"
                size="sm"
                onClick={onOpenBooking}
              >
                Book Appointment
              </SparkleButton>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-sm font-semibold text-[#fbfbfd]">Clinic Hours & Address</p>
            <p className="text-sm text-[#c7c7cc]">{CLINIC_INFO.addressLine1}</p>
            <p className="text-sm text-[#c7c7cc]">{CLINIC_INFO.addressLine2}</p>
            <p className="text-sm text-[#c7c7cc] pt-1">{CLINIC_INFO.hoursWeekday}</p>
            <p className="text-sm text-[#c7c7cc]">{CLINIC_INFO.hoursSaturday}</p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#fbfbfd]">Clinic</p>
              <ul className="space-y-1.5 text-sm text-[#c7c7cc]">
                <li>
                  <button type="button" onClick={() => navigateAndScroll('home')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateAndScroll('about')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    About Dr. Allwani
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateAndScroll('services')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    Services
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#fbfbfd]">Patients</p>
              <ul className="space-y-1.5 text-sm text-[#c7c7cc]">
                <li>
                  <button type="button" onClick={() => navigateAndScroll('testimonials')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    Testimonials
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateAndScroll('faq')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    FAQ
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateAndScroll('contact')} className="hover:text-[#fbfbfd] cursor-pointer transition-colors">
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c7c7cc]">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.brandName} · {CLINIC_INFO.doctorName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>{CLINIC_INFO.phoneDisplay}</span>
            <span>{CLINIC_INFO.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
