import type { DentalService, FaqCategory, FaqItem, ServiceCategory } from '../data/clinicData';

export interface BookingFormInput {
  patientName: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export interface BookingValidationErrors {
  patientName?: string;
  phone?: string;
  email?: string;
  serviceId?: string;
  date?: string;
  timeSlot?: string;
}

export interface Appointment {
  id: string;
  referenceCode: string;
  patientName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  timeSlot: string;
  notes: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export const WEEKDAY_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:15 PM',
];

export const SATURDAY_SLOTS = [
  '10:00 AM',
  '11:15 AM',
  '12:30 PM',
  '02:15 PM',
  '03:30 PM',
];

export function getLocalDateIso(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(
  input: BookingFormInput,
  todayIso: string = getLocalDateIso(),
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!input.patientName || input.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.';
  }

  const digitsOnly = (input.phone || '').replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailPattern.test(input.email.trim())) {
    errors.email = 'Enter a valid email address for confirmation.';
  }

  if (!input.serviceId || input.serviceId.trim() === '') {
    errors.serviceId = 'Please select a dental service.';
  }

  if (!input.date) {
    errors.date = 'Choose a preferred appointment date.';
  } else {
    if (input.date < todayIso) {
      errors.date = 'Appointment date cannot be in the past.';
    } else {
      const parsed = new Date(`${input.date}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) {
        errors.date = 'Enter a valid calendar date.';
      } else if (parsed.getDay() === 0) {
        errors.date = 'Clinic is closed on Sundays. Please choose Mon–Sat.';
      }
    }
  }

  if (!input.timeSlot || input.timeSlot.trim() === '') {
    errors.timeSlot = 'Select an available time slot.';
  }

  return errors;
}

export function getAvailableSlotsForDate(
  dateIso: string,
  existingAppointments: Appointment[],
): string[] {
  if (!dateIso) return [];
  const parsed = new Date(`${dateIso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return [];

  const dayOfWeek = parsed.getDay();
  if (dayOfWeek === 0) {
    return [];
  }

  const baseSlots = dayOfWeek === 6 ? SATURDAY_SLOTS : WEEKDAY_SLOTS;
  const bookedSet = new Set(
    existingAppointments
      .filter((apt) => apt.date === dateIso && apt.status === 'Confirmed')
      .map((apt) => apt.timeSlot),
  );

  return baseSlots.filter((slot) => !bookedSet.has(slot));
}

export function createAppointmentRecord(
  input: BookingFormInput,
  serviceTitle: string,
  now: Date = new Date(),
): Appointment {
  const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
  return {
    id: `apt-${now.getTime()}-${randomSuffix}`,
    referenceCode: `VA-${randomSuffix}`,
    patientName: input.patientName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    serviceId: input.serviceId,
    serviceTitle,
    date: input.date,
    timeSlot: input.timeSlot,
    notes: (input.notes || '').trim(),
    status: 'Confirmed',
    createdAt: now.toISOString(),
  };
}

export function filterServices(
  services: DentalService[],
  category: ServiceCategory | 'All',
  query: string = '',
): DentalService[] {
  const normalizedQuery = query.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCategory = category === 'All' || service.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      service.title.toLowerCase().includes(normalizedQuery) ||
      service.shortDesc.toLowerCase().includes(normalizedQuery) ||
      service.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterFaqs(
  faqs: FaqItem[],
  category: FaqCategory | 'All',
  query: string = '',
): FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return faqs.filter((faq) => {
    const matchesCategory = category === 'All' || faq.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const digits = phoneRaw.replace(/\D/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}
