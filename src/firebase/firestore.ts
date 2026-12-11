import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './config';
import type { ConsultationFormInput, ContactFormInput } from '../types/studio';
import {
  checkAntiSpam,
  generateEnquiryReference,
  sanitizeConsultationPayload,
  sanitizeContactPayload,
  validateConsultationForm,
  validateContactForm,
} from '../utils/validation';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid ?? null,
      email: auth?.currentUser?.email ?? null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId ?? null,
      providerInfo:
        auth?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface SubmissionOutcome {
  referenceId: string;
  submittedAtIso: string;
}

const recentSubmissionSignatures = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 60_000;

function isDuplicateSubmission(signature: string): boolean {
  const now = Date.now();
  const previous = recentSubmissionSignatures.get(signature);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  return false;
}

function recordSubmissionSignature(signature: string) {
  recentSubmissionSignatures.set(signature, Date.now());
}

/**
 * Calls our Express server-side validation & IP rate-limit endpoint before writing to Firestore.
 * Rejects spam, rate-limited bursts, and malformed payloads on the trusted backend.
 */
async function requestServerValidation(
  type: 'consultation' | 'contact',
  payload: unknown
): Promise<{ referenceId: string }> {
  const response = await fetch('/api/enquiries/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, payload }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    referenceId?: string;
    message?: string;
  };

  if (!response.ok || !data.ok) {
    throw new Error(
      data.message ||
        'We could not validate your submission right now. Please check your entries or reach us on WhatsApp.'
    );
  }

  return { referenceId: data.referenceId || generateEnquiryReference() };
}

export async function submitConsultationRequest(
  input: ConsultationFormInput,
  source = 'consultation-form'
): Promise<SubmissionOutcome> {
  if (!isFirebaseConfigured || !db) {
    throw new Error(
      'Firebase Firestore is not configured yet. Please complete Firebase setup or contact VastuScape Studio directly via WhatsApp.'
    );
  }

  const spamCheck = checkAntiSpam({
    honeypot: input.honeypot,
    formOpenedAt: input.formOpenedAt,
  });
  if (!spamCheck.ok) {
    throw new Error(spamCheck.reason);
  }

  const validation = validateConsultationForm(input);
  if (!validation.valid) {
    throw new Error('Please resolve the highlighted form fields before submitting.');
  }

  const duplicateKey = `consultation:${input.email.trim().toLowerCase()}:${input.phone.trim()}:${input.preferredDate}:${input.projectType}`;
  if (isDuplicateSubmission(duplicateKey)) {
    throw new Error(
      'A consultation request with these exact details was just submitted. Please wait a minute before sending another request.'
    );
  }

  const { referenceId } = await requestServerValidation('consultation', input);
  const sanitized = sanitizeConsultationPayload(input, referenceId, source);

  const consultationDocPath = `consultationRequests/${referenceId}`;
  const enquiryDocPath = `enquiries/${referenceId}`;

  try {
    const batch = writeBatch(db);
    const createdAt = serverTimestamp();

    batch.set(doc(db, 'consultationRequests', referenceId), {
      ...sanitized,
      createdAt,
    });

    batch.set(doc(db, 'enquiries', referenceId), {
      referenceId: sanitized.referenceId,
      enquiryCategory: 'consultation',
      name: sanitized.name,
      phone: sanitized.phone,
      email: sanitized.email,
      projectType: sanitized.projectType,
      propertyType: sanitized.propertyType,
      location: sanitized.location,
      budget: sanitized.budget,
      preferredDate: sanitized.preferredDate,
      preferredTime: sanitized.preferredTime,
      description: sanitized.description,
      source: sanitized.source,
      status: 'requested',
      createdAt,
    });

    await batch.commit();
    recordSubmissionSignature(duplicateKey);

    return {
      referenceId,
      submittedAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${consultationDocPath},${enquiryDocPath}`);
  }
}

export async function submitContactMessage(
  input: ContactFormInput,
  source = 'contact-page'
): Promise<SubmissionOutcome> {
  if (!isFirebaseConfigured || !db) {
    throw new Error(
      'Firebase Firestore is not configured yet. Please complete Firebase setup or contact VastuScape Studio directly via WhatsApp.'
    );
  }

  const spamCheck = checkAntiSpam({
    honeypot: input.honeypot,
    formOpenedAt: input.formOpenedAt,
  });
  if (!spamCheck.ok) {
    throw new Error(spamCheck.reason);
  }

  const validation = validateContactForm(input);
  if (!validation.valid) {
    throw new Error('Please resolve the highlighted fields before sending your message.');
  }

  const duplicateKey = `contact:${input.email.trim().toLowerCase()}:${input.subject.trim().toLowerCase()}`;
  if (isDuplicateSubmission(duplicateKey)) {
    throw new Error(
      'Your message was already submitted a moment ago. Please allow a short interval before resending.'
    );
  }

  const { referenceId } = await requestServerValidation('contact', input);
  const sanitized = sanitizeContactPayload(input, referenceId, source);

  const contactDocPath = `contactMessages/${referenceId}`;
  const enquiryDocPath = `enquiries/${referenceId}`;

  try {
    const batch = writeBatch(db);
    const createdAt = serverTimestamp();

    batch.set(doc(db, 'contactMessages', referenceId), {
      ...sanitized,
      createdAt,
    });

    batch.set(doc(db, 'enquiries', referenceId), {
      referenceId: sanitized.referenceId,
      enquiryCategory: 'contact',
      name: sanitized.name,
      phone: sanitized.phone,
      email: sanitized.email,
      description: `[${sanitized.subject}] ${sanitized.message}`.slice(0, 2000),
      source: sanitized.source,
      status: 'received',
      createdAt,
    });

    await batch.commit();
    recordSubmissionSignature(duplicateKey);

    return {
      referenceId,
      submittedAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${contactDocPath},${enquiryDocPath}`);
  }
}
