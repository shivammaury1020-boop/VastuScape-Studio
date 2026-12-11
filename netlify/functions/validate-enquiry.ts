import {
  checkAntiSpam,
  generateEnquiryReference,
  validateConsultationForm,
  validateContactForm,
} from '../../src/utils/validation.ts';
import type { ConsultationFormInput, ContactFormInput } from '../../src/types/studio.ts';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(clientIp: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = (rateBuckets.get(clientIp) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(clientIp, existing);
    return { limited: true, retryAfterSec };
  }
  existing.push(now);
  rateBuckets.set(clientIp, existing);
  return { limited: false, retryAfterSec: 0 };
}

function jsonResponse(body: unknown, status: number, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonResponse({ ok: false, message: 'Method not allowed.' }, 405, {
      Allow: 'POST',
    });
  }

  const clientIp =
    req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';

  const rateCheck = isRateLimited(clientIp);
  if (rateCheck.limited) {
    return jsonResponse(
      {
        ok: false,
        message:
          'Too many enquiry attempts in a short period. Please wait a few minutes or message VastuScape Studio directly on WhatsApp.',
      },
      429,
      { 'Retry-After': String(rateCheck.retryAfterSec) }
    );
  }

  let body: {
    type?: 'consultation' | 'contact';
    payload?: ConsultationFormInput | ContactFormInput;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonResponse({ ok: false, message: 'Invalid JSON request body.' }, 400);
  }

  if (!body || !body.payload || (body.type !== 'consultation' && body.type !== 'contact')) {
    return jsonResponse({ ok: false, message: 'Invalid enquiry payload structure.' }, 400);
  }

  const spam = checkAntiSpam({
    honeypot: body.payload.honeypot,
    formOpenedAt: body.payload.formOpenedAt,
  });
  if (!spam.ok) {
    return jsonResponse(
      { ok: false, message: spam.reason || 'Submission failed anti-spam verification.' },
      400
    );
  }

  if (body.type === 'consultation') {
    const result = validateConsultationForm(body.payload as ConsultationFormInput);
    if (!result.valid) {
      return jsonResponse(
        {
          ok: false,
          message: 'Please correct the invalid consultation request fields.',
          errors: result.errors,
        },
        422
      );
    }
  } else {
    const result = validateContactForm(body.payload as ContactFormInput);
    if (!result.valid) {
      return jsonResponse(
        {
          ok: false,
          message: 'Please correct the invalid contact form fields.',
          errors: result.errors,
        },
        422
      );
    }
  }

  return jsonResponse({ ok: true, referenceId: generateEnquiryReference() }, 200);
}
