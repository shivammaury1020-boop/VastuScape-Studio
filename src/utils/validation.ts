import type {
  BudgetRange,
  ConsultationFormInput,
  ConsultationProjectType,
  ContactFormInput,
  PreferredTimeWindow,
  ValidationResult,
} from '../types/studio';
import {
  BUDGET_OPTIONS,
  PREFERRED_TIME_OPTIONS,
  PROJECT_TYPES,
  STUDIO_CONFIG,
} from '../data/studioConfig';

/**
 * Schema constants synchronized verbatim with firebase-blueprint.json & firestore.rules
 */
export const SCHEMA_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  PROPERTY_TYPE_MIN: 2,
  PROPERTY_TYPE_MAX: 80,
  LOCATION_MIN: 2,
  LOCATION_MAX: 160,
  SUBJECT_MIN: 3,
  SUBJECT_MAX: 140,
  DESCRIPTION_MIN: 10,
  DESCRIPTION_MAX: 2000,
  SOURCE_MAX: 80,
  MIN_FORM_FILL_MS: 1200,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const INDIAN_PHONE_NORMALIZED_REGEX = /^(\+91)?[6-9][0-9]{9}$/;
export const DATE_ISO_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
export const REFERENCE_ID_REGEX = /^VS-[0-9]{8}-[A-Z0-9]{4,8}$/;

export function sanitizeText(value: string, maxLength: number): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultilineText(value: string, maxLength: number): string {
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

/**
 * Strips spaces, hyphens, parentheses, and leading zero/91 into strict +91XXXXXXXXXX format.
 */
export function normalizeIndianPhone(input: string): string {
  const cleaned = input.replace(/[\s\-().]/g, '').trim();
  if (/^\+91[6-9][0-9]{9}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^91[6-9][0-9]{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^0[6-9][0-9]{9}$/.test(cleaned)) {
    return `+91${cleaned.slice(1)}`;
  }
  if (/^[6-9][0-9]{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  return cleaned;
}

export function isValidIndianPhone(input: string): boolean {
  const normalized = normalizeIndianPhone(input);
  return INDIAN_PHONE_NORMALIZED_REGEX.test(normalized);
}

export function isValidEmail(input: string): boolean {
  const trimmed = input.trim();
  return (
    trimmed.length >= SCHEMA_LIMITS.EMAIL_MIN &&
    trimmed.length <= SCHEMA_LIMITS.EMAIL_MAX &&
    EMAIL_REGEX.test(trimmed)
  );
}

export function isFutureOrTodayDate(dateStr: string, todayIso?: string): boolean {
  if (!DATE_ISO_REGEX.test(dateStr)) return false;
  const baseline = todayIso ?? new Date().toISOString().slice(0, 10);
  return dateStr >= baseline;
}

export function generateEnquiryReference(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `VS-${year}${month}${day}-${suffix}`;
}

export function checkAntiSpam(input: {
  honeypot?: string;
  formOpenedAt?: number;
  nowMs?: number;
}): { ok: boolean; reason?: string } {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { ok: false, reason: 'Automated submission rejected.' };
  }
  if (typeof input.formOpenedAt === 'number' && input.formOpenedAt > 0) {
    const elapsed = (input.nowMs ?? Date.now()) - input.formOpenedAt;
    if (elapsed >= 0 && elapsed < SCHEMA_LIMITS.MIN_FORM_FILL_MS) {
      return {
        ok: false,
        reason: 'Please take a moment to review your details before submitting.',
      };
    }
  }
  return { ok: true };
}

export function validateConsultationForm(
  input: ConsultationFormInput,
  todayIso?: string
): ValidationResult<ConsultationFormInput> {
  const errors: Partial<Record<keyof ConsultationFormInput, string>> = {};

  const name = sanitizeText(input.name || '', SCHEMA_LIMITS.NAME_MAX);
  if (name.length < SCHEMA_LIMITS.NAME_MIN) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidIndianPhone(input.phone || '')) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (!isValidEmail(input.email || '')) {
    errors.email = 'Enter a valid email address.';
  }

  if (
    !input.projectType ||
    !(PROJECT_TYPES as readonly string[]).includes(input.projectType)
  ) {
    errors.projectType = 'Please select a project type.';
  }

  const propertyType = sanitizeText(input.propertyType || '', SCHEMA_LIMITS.PROPERTY_TYPE_MAX);
  if (propertyType.length < SCHEMA_LIMITS.PROPERTY_TYPE_MIN) {
    errors.propertyType = 'Please specify your property type (e.g., 4 BHK Apartment, Villa, Office).';
  }

  const location = sanitizeText(input.location || '', SCHEMA_LIMITS.LOCATION_MAX);
  if (location.length < SCHEMA_LIMITS.LOCATION_MIN) {
    errors.location = 'Please enter the property locality or city.';
  }

  if (
    !input.budget ||
    !(BUDGET_OPTIONS as readonly string[]).includes(input.budget)
  ) {
    errors.budget = 'Please choose an approximate budget range.';
  }

  if (!input.preferredDate || !DATE_ISO_REGEX.test(input.preferredDate)) {
    errors.preferredDate = 'Please select a preferred consultation date.';
  } else if (!isFutureOrTodayDate(input.preferredDate, todayIso)) {
    errors.preferredDate = 'Preferred date must be today or an upcoming date.';
  }

  if (
    !input.preferredTime ||
    !(PREFERRED_TIME_OPTIONS as readonly string[]).includes(input.preferredTime)
  ) {
    errors.preferredTime = 'Please select a preferred consultation time window.';
  }

  const description = sanitizeMultilineText(
    input.description || '',
    SCHEMA_LIMITS.DESCRIPTION_MAX
  );
  if (description.length < SCHEMA_LIMITS.DESCRIPTION_MIN) {
    errors.description = 'Please share a brief overview of your space (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(
  input: ContactFormInput
): ValidationResult<ContactFormInput> {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const name = sanitizeText(input.name || '', SCHEMA_LIMITS.NAME_MAX);
  if (name.length < SCHEMA_LIMITS.NAME_MIN) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!isValidEmail(input.email || '')) {
    errors.email = 'Enter a valid email address.';
  }

  if (!isValidIndianPhone(input.phone || '')) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  const subject = sanitizeText(input.subject || '', SCHEMA_LIMITS.SUBJECT_MAX);
  if (subject.length < SCHEMA_LIMITS.SUBJECT_MIN) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  const message = sanitizeMultilineText(input.message || '', SCHEMA_LIMITS.DESCRIPTION_MAX);
  if (message.length < SCHEMA_LIMITS.DESCRIPTION_MIN) {
    errors.message = 'Please include a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeConsultationPayload(
  input: ConsultationFormInput,
  referenceId: string,
  source: string
) {
  return {
    referenceId,
    name: sanitizeText(input.name, SCHEMA_LIMITS.NAME_MAX),
    phone: normalizeIndianPhone(input.phone),
    email: input.email.trim().toLowerCase().slice(0, SCHEMA_LIMITS.EMAIL_MAX),
    projectType: input.projectType as ConsultationProjectType,
    propertyType: sanitizeText(input.propertyType, SCHEMA_LIMITS.PROPERTY_TYPE_MAX),
    location: sanitizeText(input.location, SCHEMA_LIMITS.LOCATION_MAX),
    budget: input.budget as BudgetRange,
    preferredDate: input.preferredDate.trim(),
    preferredTime: input.preferredTime as PreferredTimeWindow,
    description: sanitizeMultilineText(input.description, SCHEMA_LIMITS.DESCRIPTION_MAX),
    source: sanitizeText(source || 'website', SCHEMA_LIMITS.SOURCE_MAX),
    status: 'requested' as const,
  };
}

export function sanitizeContactPayload(
  input: ContactFormInput,
  referenceId: string,
  source: string
) {
  return {
    referenceId,
    name: sanitizeText(input.name, SCHEMA_LIMITS.NAME_MAX),
    email: input.email.trim().toLowerCase().slice(0, SCHEMA_LIMITS.EMAIL_MAX),
    phone: normalizeIndianPhone(input.phone),
    subject: sanitizeText(input.subject, SCHEMA_LIMITS.SUBJECT_MAX),
    message: sanitizeMultilineText(input.message, SCHEMA_LIMITS.DESCRIPTION_MAX),
    source: sanitizeText(source || 'contact-page', SCHEMA_LIMITS.SOURCE_MAX),
    status: 'received' as const,
  };
}

/**
 * Generates a URL-encoded WhatsApp deep link that works reliably across mobile and desktop.
 */
export function buildWhatsAppUrl(options?: {
  projectName?: string;
  serviceName?: string;
  referenceId?: string;
  customMessage?: string;
}): string {
  let message =
    'Hello VastuScape Studio, I am interested in your interior design services. I would like to discuss my project.';

  if (options?.customMessage) {
    message = options.customMessage;
  } else if (options?.referenceId) {
    message = `Hello VastuScape Studio, I just submitted a consultation request (Reference: ${options.referenceId}). I would love to share additional details about my project.`;
  } else if (options?.projectName) {
    message = `Hello VastuScape Studio, I am inspired by "${options.projectName}" in your portfolio and would like to discuss a similar project for my space.`;
  } else if (options?.serviceName) {
    message = `Hello VastuScape Studio, I would like to enquire about your ${options.serviceName} services for my upcoming project.`;
  }

  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
