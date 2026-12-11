import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  PREFERRED_TIME_OPTIONS,
  PROJECT_TYPES,
  STUDIO_CONFIG,
} from '../../data/studioConfig';
import { isFirebaseConfigured } from '../../firebase/config';
import { submitConsultationRequest } from '../../firebase/firestore';
import type { ConsultationFormInput, ConsultationProjectType } from '../../types/studio';
import { buildWhatsAppUrl, validateConsultationForm } from '../../utils/validation';

interface ConsultationRequestFormProps {
  defaultProjectType?: ConsultationProjectType | '';
  source?: string;
}

const INITIAL_FORM: ConsultationFormInput = {
  name: '',
  phone: '',
  email: '',
  projectType: '',
  propertyType: '',
  location: '',
  budget: '',
  preferredDate: '',
  preferredTime: '',
  description: '',
  honeypot: '',
};

export function ConsultationRequestForm({
  defaultProjectType = '',
  source = 'contact-consultation',
}: ConsultationRequestFormProps) {
  const formOpenedAtRef = useRef<number>(Date.now());
  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const [form, setForm] = useState<ConsultationFormInput>({
    ...INITIAL_FORM,
    projectType: defaultProjectType,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<{
    referenceId: string;
    name: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);

  const todayIso = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (confirmedRef && confirmationRef.current) {
      confirmationRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [confirmedRef]);

  const updateField = <K extends keyof ConsultationFormInput>(
    field: K,
    value: ConsultationFormInput[K]
  ) => {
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

    const payload: ConsultationFormInput = {
      ...form,
      formOpenedAt: formOpenedAtRef.current,
    };

    const validation = validateConsultationForm(payload, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const outcome = await submitConsultationRequest(payload, source);
      setConfirmedRef({
        referenceId: outcome.referenceId,
        name: payload.name.trim(),
        preferredDate: payload.preferredDate,
        preferredTime: payload.preferredTime,
      });
      setForm({ ...INITIAL_FORM, projectType: defaultProjectType });
      formOpenedAtRef.current = Date.now();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not record your request right now. Please try again or reach us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div
        ref={confirmationRef}
        role="status"
        aria-live="polite"
        className="scroll-mt-28 border border-[#A58A66]/45 bg-[#FCFBF8] p-8 sm:p-10 space-y-6"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-[#8B7150] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs tracking-[0.16em] text-[#858078]">CONSULTATION REQUEST RECEIVED</p>
            <h3 className="mt-2 font-serif text-3xl text-[#151515]">
              Thank you, {confirmedRef.name}.
            </h3>
            <p className="mt-3 text-sm text-[#57544E] leading-relaxed">
              Your consultation <strong className="font-medium text-[#151515]">request</strong> has
              been recorded securely. Please note that your preferred date (
              <span className="tabular-nums">{confirmedRef.preferredDate}</span>,{' '}
              {confirmedRef.preferredTime}) is not automatically confirmed—our studio team will
              review your brief and reach out personally to confirm availability.
            </p>
          </div>
        </div>

        <div className="border-t border-b border-[#20201E]/10 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs tracking-[0.14em] text-[#858078]">ENQUIRY REFERENCE</span>
          <span
            data-testid="consultation-reference-id"
            className="font-mono text-sm tracking-wider text-[#151515] font-medium tabular-nums"
          >
            {confirmedRef.referenceId}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={buildWhatsAppUrl({ referenceId: confirmedRef.referenceId })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#151515] text-[#FCFBF8] text-sm tracking-wide hover:bg-[#2E2D2A] transition-colors whitespace-nowrap"
          >
            Continue on WhatsApp
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setConfirmedRef(null)}
            className="px-6 py-3 border border-[#20201E]/20 text-sm text-[#20201E] hover:border-[#A58A66] hover:text-[#A58A66] transition-colors whitespace-nowrap cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    'w-full bg-transparent border-b border-[#20201E]/25 py-3 text-sm text-[#151515] placeholder:text-[#858078] focus:border-[#A58A66] focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7" aria-label="Consultation request form">
      {!isFirebaseConfigured && (
        <div
          role="alert"
          className="border border-[#A58A66] bg-[#FCFBF8] p-4 flex items-start gap-3 text-xs text-[#57544E]"
        >
          <AlertCircle className="w-4 h-4 text-[#A58A66] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium text-[#151515]">Firebase setup required for database storage</p>
            <p className="mt-1">
              Configure your Firebase credentials in <code>.env</code> or{' '}
              <code>firebase-applet-config.json</code> to save submissions in Firestore, or message
              us directly on WhatsApp ({STUDIO_CONFIG.primaryPhoneDisplay}).
            </p>
          </div>
        </div>
      )}

      {/* Honeypot anti-spam trap (hidden from human users & assistive technology) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="consult-website-field">Leave this field empty</label>
        <input
          id="consult-website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot || ''}
          onChange={(e) => updateField('honeypot', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        <div>
          <label htmlFor="consult-name" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Full Name *
          </label>
          <input
            id="consult-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'consult-name-error' : undefined}
            className={inputBaseClass}
          />
          {errors.name && (
            <p id="consult-name-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="consult-phone" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Phone Number (India) *
          </label>
          <input
            id="consult-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'consult-phone-error' : undefined}
            className={`${inputBaseClass} tabular-nums`}
          />
          {errors.phone && (
            <p id="consult-phone-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="consult-email" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Email Address *
          </label>
          <input
            id="consult-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'consult-email-error' : undefined}
            className={inputBaseClass}
          />
          {errors.email && (
            <p id="consult-email-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-project-type"
            className="block text-xs tracking-[0.12em] text-[#6E6961]"
          >
            Project Type *
          </label>
          <select
            id="consult-project-type"
            name="projectType"
            required
            value={form.projectType}
            onChange={(e) =>
              updateField('projectType', e.target.value as ConsultationFormInput['projectType'])
            }
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? 'consult-project-type-error' : undefined}
            className={`${inputBaseClass} bg-[#FCFBF8]`}
          >
            <option value="">Select project type</option>
            {PROJECT_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p id="consult-project-type-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.projectType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-property-type"
            className="block text-xs tracking-[0.12em] text-[#6E6961]"
          >
            Property Type *
          </label>
          <input
            id="consult-property-type"
            name="propertyType"
            type="text"
            required
            value={form.propertyType}
            onChange={(e) => updateField('propertyType', e.target.value)}
            placeholder="e.g., 4 BHK Apartment, Independent Villa, Boutique Office"
            aria-invalid={Boolean(errors.propertyType)}
            aria-describedby={errors.propertyType ? 'consult-property-type-error' : undefined}
            className={inputBaseClass}
          />
          {errors.propertyType && (
            <p id="consult-property-type-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.propertyType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-location"
            className="block text-xs tracking-[0.12em] text-[#6E6961]"
          >
            Property Location *
          </label>
          <input
            id="consult-location"
            name="location"
            type="text"
            required
            value={form.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g., South Delhi, Gurugram, Noida"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'consult-location-error' : undefined}
            className={inputBaseClass}
          />
          {errors.location && (
            <p id="consult-location-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="consult-budget" className="block text-xs tracking-[0.12em] text-[#6E6961]">
            Approximate Budget *
          </label>
          <select
            id="consult-budget"
            name="budget"
            required
            value={form.budget}
            onChange={(e) =>
              updateField('budget', e.target.value as ConsultationFormInput['budget'])
            }
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? 'consult-budget-error' : undefined}
            className={`${inputBaseClass} bg-[#FCFBF8]`}
          >
            <option value="">Select approximate budget</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p id="consult-budget-error" className="mt-1.5 text-xs text-[#9B3A2F]">
              {errors.budget}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="consult-date"
              className="block text-xs tracking-[0.12em] text-[#6E6961]"
            >
              Preferred Date *
            </label>
            <input
              id="consult-date"
              name="preferredDate"
              type="date"
              required
              min={todayIso}
              value={form.preferredDate}
              onChange={(e) => updateField('preferredDate', e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? 'consult-date-error' : undefined}
              className={`${inputBaseClass} tabular-nums`}
            />
            {errors.preferredDate && (
              <p id="consult-date-error" className="mt-1.5 text-xs text-[#9B3A2F]">
                {errors.preferredDate}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="consult-time"
              className="block text-xs tracking-[0.12em] text-[#6E6961]"
            >
              Preferred Time *
            </label>
            <select
              id="consult-time"
              name="preferredTime"
              required
              value={form.preferredTime}
              onChange={(e) =>
                updateField('preferredTime', e.target.value as ConsultationFormInput['preferredTime'])
              }
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={errors.preferredTime ? 'consult-time-error' : undefined}
              className={`${inputBaseClass} bg-[#FCFBF8]`}
            >
              <option value="">Select window</option>
              {PREFERRED_TIME_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.preferredTime && (
              <p id="consult-time-error" className="mt-1.5 text-xs text-[#9B3A2F]">
                {errors.preferredTime}
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="consult-description"
          className="block text-xs tracking-[0.12em] text-[#6E6961]"
        >
          Project Description *
        </label>
        <textarea
          id="consult-description"
          name="description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="Tell us about your approximate carpet area, possession timeline, rooms to be designed, and aesthetic preferences..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'consult-description-error' : undefined}
          className={`${inputBaseClass} resize-y`}
        />
        {errors.description && (
          <p id="consult-description-error" className="mt-1.5 text-xs text-[#9B3A2F]">
            {errors.description}
          </p>
        )}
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

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#6E6961] max-w-md leading-relaxed">
          Submitting sends a consultation request—not an automatic booking confirmation. Our studio
          will confirm schedule availability personally.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#151515] text-[#FCFBF8] text-sm tracking-[0.04em] hover:bg-[#2E2D2A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {submitting ? 'Submitting Request...' : 'Request Consultation'}
        </button>
      </div>
    </form>
  );
}
