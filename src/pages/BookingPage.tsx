import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, Clock, MessageCircle, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData';
import {
  buildWhatsAppUrl,
  createAppointmentRecord,
  getAvailableSlotsForDate,
  getLocalDateIso,
  validateBookingForm,
  type Appointment,
  type BookingValidationErrors,
} from '../utils/booking';
import { SparkleButton } from '../components/SparkleButton';

interface BookingPageProps {
  preselectedServiceId?: string;
  appointments: Appointment[];
  onCreateAppointment: (apt: Appointment) => void;
  onCancelAppointment: (id: string) => void;
  onBackToHome: () => void;
}

export function BookingPage({
  preselectedServiceId,
  appointments,
  onCreateAppointment,
  onCancelAppointment,
  onBackToHome,
}: BookingPageProps) {
  const todayIso = getLocalDateIso();
  const [activeTab, setActiveTab] = useState<'book' | 'manage'>('book');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || DENTAL_SERVICES[0].id);
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const availableSlots = getAvailableSlotsForDate(date, appointments);
  const activeAppointmentsCount = appointments.filter((a) => a.status === 'Confirmed').length;

  useEffect(() => {
    if (timeSlot && !availableSlots.includes(timeSlot)) {
      setTimeSlot('');
    }
  }, [date, availableSlots, timeSlot]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(
      { patientName, phone, email, serviceId, date, timeSlot, notes },
      todayIso,
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const selectedService = DENTAL_SERVICES.find((s) => s.id === serviceId);
    const newRecord = createAppointmentRecord(
      { patientName, phone, email, serviceId, date, timeSlot, notes },
      selectedService?.title || 'Dental Consultation',
    );
    onCreateAppointment(newRecord);
    setConfirmedBooking(newRecord);
    setErrors({});
    setPatientName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setTimeSlot('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappConfirmUrl = confirmedBooking
    ? buildWhatsAppUrl(
        CLINIC_INFO.phoneRaw,
        `Hello Dr. Vikas Allwani's clinic, I just booked appointment ${confirmedBooking.referenceCode} for ${confirmedBooking.serviceTitle} on ${confirmedBooking.date} at ${confirmedBooking.timeSlot} under ${confirmedBooking.patientName}.`,
      )
    : '';

  return (
    <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-10 space-y-8 bg-[#fbfbfd]">
      {/* Back Button & Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3a3a3c] hover:text-[#1d1d1f] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="inline-flex p-1 bg-[#f5f5f7] rounded-full border border-[#d2d2d7] gap-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab('book');
              setConfirmedBooking(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'book'
                ? 'bg-[#0071e3] text-white shadow-xs'
                : 'text-[#3a3a3c] hover:text-[#1d1d1f]'
            }`}
          >
            Schedule Visit
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'manage'
                ? 'bg-[#0071e3] text-white shadow-xs'
                : 'text-[#3a3a3c] hover:text-[#1d1d1f]'
            }`}
          >
            My Bookings ({activeAppointmentsCount})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-6 sm:p-10 space-y-8">
        <div className="border-b border-[#d2d2d7] pb-6 space-y-2">
          <p className="text-xs font-semibold text-[#0071e3]">Online Appointment Portal</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
            Book Your Consultation with {CLINIC_INFO.doctorName}
          </h1>
          <p className="text-sm text-[#3a3a3c]">
            {CLINIC_INFO.hoursWeekday} · {CLINIC_INFO.hoursSaturday} · Unhurried 45-minute studio visits.
          </p>
        </div>

        {activeTab === 'manage' ? (
          <div className="space-y-4" data-testid="saved-bookings-list">
            {appointments.length === 0 ? (
              <div className="bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7] p-10 text-center space-y-3">
                <p className="text-base font-semibold text-[#1d1d1f]">No scheduled visits yet</p>
                <p className="text-sm text-[#3a3a3c]">
                  Book your first consultation with Dr. Vikas Allwani to see confirmation details here.
                </p>
                <div className="pt-2">
                  <SparkleButton
                    onClick={() => setActiveTab('book')}
                    size="md"
                    className="rounded-full"
                  >
                    Schedule Appointment
                  </SparkleButton>
                </div>
              </div>
            ) : (
              appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#3a3a3c] tabular-nums">
                      <span className="font-semibold text-[#0071e3]">{apt.referenceCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{apt.status}</span>
                    </div>
                    <p className="text-base font-bold text-[#1d1d1f]">{apt.serviceTitle}</p>
                    <p className="text-sm text-[#3a3a3c]">
                      {apt.patientName} · {apt.date} at {apt.timeSlot}
                    </p>
                  </div>
                  {apt.status === 'Confirmed' && (
                    <button
                      type="button"
                      onClick={() => onCancelAppointment(apt.id)}
                      aria-label={`Cancel appointment ${apt.referenceCode}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#d2d2d7] bg-white text-xs font-semibold text-[#3a3a3c] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors cursor-pointer self-start sm:self-center shadow-2xs"
                    >
                      <Trash2 className="w-4 h-4" />
                      Cancel Visit
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        ) : confirmedBooking ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-6 px-2 sm:px-8 text-center space-y-6 bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7]"
            data-testid="booking-confirmation"
          >
            <div className="w-14 h-14 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0071e3] tabular-nums">
                Booking Reference · {confirmedBooking.referenceCode}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">Appointment Confirmed</h2>
              <p className="text-sm text-[#3a3a3c] max-w-md mx-auto">
                We have reserved your unhurried consultation with {CLINIC_INFO.doctorName}. Please arrive 10 minutes prior to your visit.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 text-left text-sm space-y-3 border border-[#d2d2d7] max-w-lg mx-auto shadow-2xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#3a3a3c]">Patient Name</span>
                <span className="font-semibold text-[#1d1d1f]">{confirmedBooking.patientName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#3a3a3c]">Treatment</span>
                <span className="font-semibold text-[#1d1d1f]">{confirmedBooking.serviceTitle}</span>
              </div>
              <div className="flex justify-between gap-4 tabular-nums">
                <span className="text-[#3a3a3c]">Date & Time</span>
                <span className="font-semibold text-[#1d1d1f]">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setActiveTab('manage')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#d2d2d7] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                View My Bookings ({activeAppointmentsCount})
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="booking-name" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                  Patient Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    if (errors.patientName) setErrors({ ...errors, patientName: undefined });
                  }}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/60 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                />
                {errors.patientName && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.patientName}</p>
                )}
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="+91 98204 51290"
                  className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/60 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1.5">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="booking-email" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/60 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="booking-service" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                  Treatment / Consultation
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => {
                    setServiceId(e.target.value);
                    if (errors.serviceId) setErrors({ ...errors, serviceId: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                >
                  {DENTAL_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title} ({service.startingPrice})
                    </option>
                  ))}
                </select>
                {errors.serviceId && <p className="text-xs text-red-600 mt-1.5">{errors.serviceId}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="booking-date" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#0071e3]" />
                  Preferred Date (Mon – Sat)
                </span>
              </label>
              <input
                id="booking-date"
                type="date"
                min={todayIso}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors({ ...errors, date: undefined });
                }}
                className="w-full sm:w-72 px-4 py-3 rounded-full bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] tabular-nums"
              />
              {errors.date && <p className="text-xs text-red-600 mt-1.5">{errors.date}</p>}
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1d1d1f] mb-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0071e3]" />
                  Available Time Slots
                </span>
              </span>
              {availableSlots.length === 0 ? (
                <p className="text-xs text-[#3a3a3c] bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-4">
                  No slots available on this date (Sundays are closed). Please pick another day.
                </p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {availableSlots.map((slot) => {
                    const selected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setTimeSlot(slot);
                          if (errors.timeSlot) setErrors({ ...errors, timeSlot: undefined });
                        }}
                        className={`py-2.5 px-3 rounded-full text-xs font-semibold border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                          selected
                            ? 'bg-[#0071e3] text-white border-[#0071e3]'
                            : 'bg-[#f5f5f7] text-[#1d1d1f] border-[#d2d2d7] hover:border-[#0071e3]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              )}
              {errors.timeSlot && <p className="text-xs text-red-600 mt-2">{errors.timeSlot}</p>}
            </div>

            <div>
              <label htmlFor="booking-notes" className="block text-xs font-semibold text-[#1d1d1f] mb-2">
                Comfort Notes or Symptoms (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share sensitivity, tooth concern, or preferred callback time..."
                className="w-full px-4 py-3 rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73]/60 focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
              />
            </div>

            <div className="pt-4 border-t border-[#d2d2d7] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#3a3a3c]">
                No pre-payment required · Transparent fee estimate shared prior to care.
              </p>
              <SparkleButton
                type="submit"
                size="lg"
                className="w-full sm:w-auto rounded-full"
              >
                Confirm Appointment
              </SparkleButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
