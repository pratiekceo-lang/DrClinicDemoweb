import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { buildWhatsAppUrl } from '../utils/booking';

export function WhatsAppFloatingButton() {
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.phoneRaw, CLINIC_INFO.whatsappGreeting);

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dr. Vikas Allwani's clinic on WhatsApp"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-lg border border-white/20 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp for Enquiries</span>
    </motion.a>
  );
}
