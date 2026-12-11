import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  checkAntiSpam,
  generateEnquiryReference,
  validateConsultationForm,
  validateContactForm,
} from './src/utils/validation.ts';
import type { ConsultationFormInput, ContactFormInput } from './src/types/studio.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Sliding-window in-memory IP rate limiter for enquiry validation
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'vastuscape-studio' });
  });

  app.post('/api/enquiries/validate', (req, res) => {
    const clientIp =
      (typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
        : req.ip) || 'unknown';

    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      return res.status(429).json({
        ok: false,
        message:
          'Too many enquiry attempts in a short period. Please wait a few minutes or message VastuScape Studio directly on WhatsApp.',
      });
    }

    const body = req.body as {
      type?: 'consultation' | 'contact';
      payload?: ConsultationFormInput | ContactFormInput;
    };

    if (!body || !body.payload || (body.type !== 'consultation' && body.type !== 'contact')) {
      return res.status(400).json({
        ok: false,
        message: 'Invalid enquiry payload structure.',
      });
    }

    const spam = checkAntiSpam({
      honeypot: body.payload.honeypot,
      formOpenedAt: body.payload.formOpenedAt,
    });
    if (!spam.ok) {
      return res.status(400).json({
        ok: false,
        message: spam.reason || 'Submission failed anti-spam verification.',
      });
    }

    if (body.type === 'consultation') {
      const result = validateConsultationForm(body.payload as ConsultationFormInput);
      if (!result.valid) {
        return res.status(422).json({
          ok: false,
          message: 'Please correct the invalid consultation request fields.',
          errors: result.errors,
        });
      }
    } else {
      const result = validateContactForm(body.payload as ContactFormInput);
      if (!result.valid) {
        return res.status(422).json({
          ok: false,
          message: 'Please correct the invalid contact form fields.',
          errors: result.errors,
        });
      }
    }

    return res.status(200).json({
      ok: true,
      referenceId: generateEnquiryReference(),
    });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VastuScape Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
