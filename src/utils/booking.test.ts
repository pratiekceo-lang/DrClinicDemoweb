import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  createAppointmentRecord,
  filterFaqs,
  filterServices,
  getAvailableSlotsForDate,
  SATURDAY_SLOTS,
  validateBookingForm,
  WEEKDAY_SLOTS,
} from './booking';
import { CLINIC_FAQS, DENTAL_SERVICES } from '../data/clinicData';

test('validateBookingForm catches missing and invalid fields', () => {
  const errors = validateBookingForm(
    {
      patientName: 'A',
      phone: '12345',
      email: 'not-an-email',
      serviceId: '',
      date: '2026-11-22', // Sunday
      timeSlot: '',
    },
    '2026-11-24',
  );

  assert.ok(errors.patientName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.serviceId);
  assert.ok(errors.date);
  assert.ok(errors.timeSlot);
});

test('validateBookingForm rejects Sunday dates and past dates cleanly', () => {
  const sundayErrors = validateBookingForm(
    {
      patientName: 'Aarav Mehta',
      phone: '9820451290',
      email: 'aarav@example.com',
      serviceId: 'comprehensive-checkup',
      date: '2026-11-29', // Sunday
      timeSlot: '10:30 AM',
    },
    '2026-11-24',
  );
  assert.match(sundayErrors.date ?? '', /Sundays/i);

  const validErrors = validateBookingForm(
    {
      patientName: 'Aarav Mehta',
      phone: '+91 98204 51290',
      email: 'aarav@example.com',
      serviceId: 'comprehensive-checkup',
      date: '2026-11-25', // Wednesday
      timeSlot: '10:30 AM',
    },
    '2026-11-24',
  );
  assert.deepEqual(validErrors, {});
});

test('getAvailableSlotsForDate excludes booked slots and handles Saturday/Sunday schedules', () => {
  const sundaySlots = getAvailableSlotsForDate('2026-11-29', []);
  assert.deepEqual(sundaySlots, []);

  const saturdaySlots = getAvailableSlotsForDate('2026-11-28', []);
  assert.deepEqual(saturdaySlots, SATURDAY_SLOTS);

  const existing = [
    createAppointmentRecord(
      {
        patientName: 'Meera K',
        phone: '9820451290',
        email: 'meera@example.com',
        serviceId: 'enamel-whitening',
        date: '2026-11-25',
        timeSlot: '10:30 AM',
      },
      'Enamel-Safe Whitening',
      new Date('2026-11-24T10:00:00Z'),
    ),
  ];

  const availableWednesday = getAvailableSlotsForDate('2026-11-25', existing);
  assert.equal(availableWednesday.includes('10:30 AM'), false);
  assert.equal(availableWednesday.length, WEEKDAY_SLOTS.length - 1);
});

test('filterServices and filterFaqs accurately filter by category and query', () => {
  const cosmetic = filterServices(DENTAL_SERVICES, 'Cosmetic');
  assert.ok(cosmetic.length >= 2);
  assert.ok(cosmetic.every((s) => s.category === 'Cosmetic'));

  const implantQuery = filterServices(DENTAL_SERVICES, 'All', 'implant');
  assert.equal(implantQuery.length, 1);
  assert.equal(implantQuery[0].id, 'ceramic-implants');

  const safetyFaqs = filterFaqs(CLINIC_FAQS, 'Comfort & Safety');
  assert.ok(safetyFaqs.length >= 2);
  assert.ok(safetyFaqs.every((f) => f.category === 'Comfort & Safety'));
});

test('buildWhatsAppUrl formats digits and encodes message cleanly', () => {
  const url = buildWhatsAppUrl('+91 98204 51290', 'Hello Dr. Allwani');
  assert.equal(url, 'https://wa.me/919820451290?text=Hello%20Dr.%20Allwani');
});
