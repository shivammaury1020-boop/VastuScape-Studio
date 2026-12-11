import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { submitContactMessage } from '../../firebase/firestore';
import type { ContactFormInput } from '../../types/studio';
import { validateContactForm } from '../../utils/validation';

const INITIAL_CONTACT: ContactFormInput = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  honeypot: '',
};

export function ContactMessageForm() {
  const openedAtRef = useRef<number>(Date.now());
  const receiptRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState<ContactFormInput>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceId: string; name: string } | null>(null);

  useEffect(() => {
    if (receipt && receiptRef.current) {
      receiptRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [receipt]);

  const updateField = <K extends keyof ContactFormInput>(field: K, value: ContactFormInput[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const payload: ContactFormInput = {
      ...form,
      formOpenedAt: openedAtRef.current,
    };

    const validation = validateContactForm(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const outcome = await submitContactMessage(payload, 'contact-message-form');
      setReceipt({ referenceId: outcome.referenceId, name: payload.name.trim() });
      setForm(INITIAL_CONTACT);
      openedAtRef.current = Date.now();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again or reach us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div
        ref={receiptRef}
        role="status"
        aria-live="polite"
        className="scroll-mt-28 border border-[#A58A66]/45 bg-[#FCFBF8] p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#8B7150] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs tracking-[0.16em] text-[#858078]">MESSAGE RECEIVED</p>
            <h3 className="mt-1.5 font-serif text-2xl text-[#151515]">
              Thank you for reaching out, {receipt.name}.
            </h3>
            <p className="mt-2 text-sm text-[#57544E] leading-relaxed">
              Your message has been logged under reference{' '}
              <span className="font-mono text-xs text-[#151515] font-medium tabular-nums">
                {receipt.referenceId}
              </span>
              . Our studio team will respond promptly.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="px-5 py-2.5 border border-[#20201E]/20 text-xs tracking-[0.1em] text-[#20201E] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full bg-transparent border-b border-[#20201E]/25 py-3 text-sm text-[#151515] placeholder:text-[#858078] focus:border-[#A58A66] focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="General contact form">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company-hp">Leave empty</label>
        <input
          id="contact-company-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot || ''}
          onChange={(e) => updateField('honeypot', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-name" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1.5 text-xs text-[#9B3A2F]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Phone *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputClass} tabular-nums`}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-[#9B3A2F]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-email" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1.5 text-xs text-[#9B3A2F]">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs tracking-[0.12em] text-[#6E6961]"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            placeholder="e.g., Press enquiry, vendor collaboration, general question"
            aria-invalid={Boolean(errors.subject)}
            className={inputClass}
          />
          {errors.subject && <p className="mt-1.5 text-xs text-[#9B3A2F]">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs tracking-[0.12em] text-[#6E6961]">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="How can VastuScape Studio assist you?"
          aria-invalid={Boolean(errors.message)}
          className={`${inputClass} resize-y`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-[#9B3A2F]">{errors.message}</p>}
      </div>

      {submitError && (
        <div
          role="alert"
          className="border border-[#9B3A2F]/40 bg-[#9B3A2F]/5 px-4 py-3 text-sm text-[#812B22] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-[0.04em] hover:bg-[#2E2D2A] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Sending Message...' : 'Send Message'}
      </button>
    </form>
  );
}
