import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  checkAntiSpam,
  generateEnquiryReference,
  isValidEmail,
  isValidIndianPhone,
  normalizeIndianPhone,
  REFERENCE_ID_REGEX,
  sanitizeConsultationPayload,
  validateConsultationForm,
  validateContactForm,
} from './validation';

test('normalizes and validates Indian phone numbers accurately', () => {
  assert.equal(normalizeIndianPhone('8700440536'), '+918700440536');
  assert.equal(normalizeIndianPhone('+91 87004-40536'), '+918700440536');
  assert.equal(normalizeIndianPhone('089205 94423'), '+918920594423');
  assert.equal(normalizeIndianPhone('919876543210'), '+919876543210');

  assert.equal(isValidIndianPhone('8700440536'), true);
  assert.equal(isValidIndianPhone('+91 87004 40536'), true);
  assert.equal(isValidIndianPhone('1234567890'), false); // starts with 1
  assert.equal(isValidIndianPhone('98765'), false); // too short
  assert.equal(isValidIndianPhone('abcde98765'), false);
});

test('validates email addresses strictly', () => {
  assert.equal(isValidEmail('ananya.sharma@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
  assert.equal(isValidEmail(''), false);
});

test('generates reference IDs matching Firestore security rules regex', () => {
  const ref = generateEnquiryReference(new Date('2026-12-10T10:00:00Z'));
  assert.equal(REFERENCE_ID_REGEX.test(ref), true);
  assert.ok(ref.startsWith('VS-20261210-'));
});

test('anti-spam rejects filled honeypots and instant bot submissions', () => {
  assert.equal(checkAntiSpam({ honeypot: 'http://spam.example' }).ok, false);
  assert.equal(checkAntiSpam({ honeypot: '', formOpenedAt: 1000, nowMs: 1200 }).ok, false);
  assert.equal(checkAntiSpam({ honeypot: '', formOpenedAt: 1000, nowMs: 4000 }).ok, true);
});

test('consultation validation rejects missing/past fields and accepts valid brief', () => {
  const emptyResult = validateConsultationForm(
    {
      name: '',
      phone: '12345',
      email: 'bad',
      projectType: '',
      propertyType: '',
      location: '',
      budget: '',
      preferredDate: '2020-01-01',
      preferredTime: '',
      description: 'short',
    },
    '2026-12-10'
  );

  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.projectType);
  assert.ok(emptyResult.errors.propertyType);
  assert.ok(emptyResult.errors.location);
  assert.ok(emptyResult.errors.budget);
  assert.ok(emptyResult.errors.preferredDate);
  assert.ok(emptyResult.errors.preferredTime);
  assert.ok(emptyResult.errors.description);

  const validInput = {
    name: 'Aarav Mehta',
    phone: '+91 98101 23456',
    email: 'Aarav.Mehta@Example.com',
    projectType: 'Residential' as const,
    propertyType: '4 BHK Apartment',
    location: 'South Delhi',
    budget: '₹20–40 Lakhs' as const,
    preferredDate: '2026-12-20',
    preferredTime: 'Morning (10:00 AM – 12:30 PM)' as const,
    description: 'Looking for complete warm minimalist interior design before March handover.',
  };

  const validResult = validateConsultationForm(validInput, '2026-12-10');
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});

  const sanitized = sanitizeConsultationPayload(
    validInput,
    'VS-20261210-AB12CD',
    'contact-page'
  );
  assert.equal(sanitized.phone, '+919810123456');
  assert.equal(sanitized.email, 'aarav.mehta@example.com');
  assert.equal(sanitized.status, 'requested');
});

test('contact form validation enforces all required fields', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'nope',
    phone: '0000000000',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.equal(Object.keys(invalid.errors).length, 5);

  const valid = validateContactForm({
    name: 'Priya Kapoor',
    email: 'priya@example.com',
    phone: '9876543210',
    subject: 'Villa Consultation Enquiry',
    message: 'We are planning a contemporary villa in Gurugram and would love to connect.',
  });
  assert.equal(valid.valid, true);
});

test('WhatsApp deep link encodes default, project, service, and reference messages', () => {
  const defaultUrl = buildWhatsAppUrl();
  assert.ok(defaultUrl.startsWith('https://wa.me/918700440536?text='));
  assert.ok(decodeURIComponent(defaultUrl).includes('VastuScape Studio'));

  const projectUrl = buildWhatsAppUrl({ projectName: 'Taj Quartzite Culinary Atelier' });
  assert.ok(decodeURIComponent(projectUrl).includes('Taj Quartzite Culinary Atelier'));

  const refUrl = buildWhatsAppUrl({ referenceId: 'VS-20261210-XY89ZT' });
  assert.ok(decodeURIComponent(refUrl).includes('VS-20261210-XY89ZT'));
});
