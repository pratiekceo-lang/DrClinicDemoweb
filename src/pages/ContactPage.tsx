import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { buildWhatsAppUrl } from '../utils/booking';
import { SparkleButton } from '../components/SparkleButton';

interface ContactPageProps {
  onBookService: () => void;
}

export function ContactPage({ onBookService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('General Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    CLINIC_INFO.phoneRaw,
    CLINIC_INFO.whatsappGreeting,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contactInfo.trim().length < 5 || message.trim().length < 6) {
      setError('Please enter your name, phone or email, and a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setContactInfo('');
    setMessage('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-12 bg-[#fbfbfd]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="max-w-2xl space-y-3"
      >
        <p className="text-xs font-semibold text-[#0071e3]">Contact Us</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1d1d1f] leading-tight">
          Visit {CLINIC_INFO.brandName} or{' '}
          <span className="font-[family-name:var(--font-display)] text-[#0071e3]">
            Message Us Directly
          </span>
        </h1>
        <p className="text-base text-[#3a3a3c] leading-relaxed">
          Reach Dr. Vikas Allwani’s care desk for routine checkups, second opinions, or urgent same-day relief.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Clinic Details + WhatsApp Direct Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.38, delay: 0.06 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Prominent WhatsApp Consultation Card */}
          <div className="bg-[#f5f5f7] rounded-3xl p-7 text-[#1d1d1f] space-y-4 border border-[#d2d2d7]">
            <div className="w-11 h-11 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold">Instant WhatsApp Desk</h2>
              <p className="text-sm text-[#3a3a3c] leading-relaxed">
                Prefer quick messaging? Chat directly with our reception coordinator to check slot availability or share dental concerns.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Clinic Location & Hours */}
          <div className="bg-white rounded-3xl border border-[#d2d2d7] p-7 space-y-5 shadow-2xs">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-sm">
                <p className="font-bold text-[#1d1d1f]">Clinic Address</p>
                <p className="text-[#3a3a3c]">{CLINIC_INFO.addressLine1}</p>
                <p className="text-[#3a3a3c]">{CLINIC_INFO.addressLine2}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-sm">
                <p className="font-bold text-[#1d1d1f]">Studio Hours</p>
                <p className="text-[#3a3a3c]">{CLINIC_INFO.hoursWeekday}</p>
                <p className="text-[#3a3a3c]">{CLINIC_INFO.hoursSaturday}</p>
                <p className="text-[#3a3a3c]">{CLINIC_INFO.hoursSunday}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-sm">
                <p className="font-bold text-[#1d1d1f]">Phone & Email</p>
                <p className="text-[#3a3a3c] tabular-nums">{CLINIC_INFO.phoneDisplay}</p>
                <p className="text-[#3a3a3c] inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  {CLINIC_INFO.email}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <SparkleButton
                variant="primary"
                size="md"
                onClick={onBookService}
                className="w-full py-3 rounded-full"
              >
                Book Appointment Online
              </SparkleButton>
            </div>
          </div>
        </motion.div>

        {/* Right: Validated Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-7 bg-white rounded-3xl border border-[#d2d2d7] p-7 sm:p-9 shadow-2xs"
        >
          {submitted ? (
            <div className="py-10 text-center space-y-4" data-testid="contact-confirmation">
              <div className="w-12 h-12 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-[#1d1d1f]">Message Received</h2>
              <p className="text-sm text-[#3a3a3c] max-w-md mx-auto">
                Thank you for writing to {CLINIC_INFO.doctorName}’s studio. Our coordinator will reply within 2 business hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-semibold cursor-pointer shadow-sm"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-[#1d1d1f]">Send an Inquiry</h2>
                <p className="text-sm text-[#3a3a3c]">
                  Share your question or preferred callback window and we will get back to you promptly.
                </p>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Deshmukh"
                    className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-info" className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+91 98204... or email"
                    className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                >
                  <option value="General Consultation">General Consultation</option>
                  <option value="Cosmetic & Veneers">Cosmetic & Veneers</option>
                  <option value="Dental Implants">Dental Implants</option>
                  <option value="Clear Aligners">Clear Aligners</option>
                  <option value="Urgent Dental Care">Urgent Dental Care</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us briefly how Dr. Vikas Allwani’s team can help..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
