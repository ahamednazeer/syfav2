'use client';

import { useEffect, useId, useRef, useState } from 'react';

export interface EnquiryFormProps {
  initialType?: string;
  initialTopic?: string;
  onClearContext?: () => void;
  compact?: boolean;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  degree: string;
  track: string;
  message: string;
}

interface EnquirySuccessPayload {
  ok: true;
  mode: 'delivered' | 'local-preview';
  referenceId: string;
  receivedAt: string;
  summary: {
    name: string;
    email: string;
    phone: string;
    degree: string;
    track: string;
    topic: string | null;
    message: string;
  };
  notice?: string;
}

const DEGREE_OPTIONS = [
  'B.E. / B.Tech',
  'MCA / BCA',
  'Diploma',
  'Fresh Graduate',
  'College Faculty',
] as const;

const TRACK_OPTIONS = [
  'Final-Year Project',
  'Practical Technical Course',
  'Technical Internship',
  'In-Plant Training (IPT)',
  'Industrial Training',
  'College Campus Workshop',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeTrackOption(rawType?: string): string {
  if (!rawType) return '';
  const cleaned = rawType.trim().toLowerCase();
  const direct = TRACK_OPTIONS.find((opt) => opt.toLowerCase() === cleaned);
  if (direct) return direct;
  if (cleaned.includes('project')) return 'Final-Year Project';
  if (cleaned.includes('course')) return 'Practical Technical Course';
  if (cleaned.includes('in-plant') || cleaned.includes('ipt')) return 'In-Plant Training (IPT)';
  if (cleaned.includes('industrial')) return 'Industrial Training';
  if (cleaned.includes('internship')) return 'Technical Internship';
  if (cleaned.includes('workshop') || cleaned.includes('campus')) return 'College Campus Workshop';
  return '';
}

export function EnquiryForm({
  initialType,
  initialTopic,
  onClearContext,
  compact = false,
}: EnquiryFormProps) {
  const uid = useId();
  const successRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    degree: '',
    track: normalizeTrackOption(initialType),
    message: '',
  });

  const [activeTopic, setActiveTopic] = useState<string>(initialTopic?.trim() ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<EnquirySuccessPayload | null>(null);

  useEffect(() => {
    const mappedTrack = normalizeTrackOption(initialType);
    if (mappedTrack) {
      setValues((prev) => ({ ...prev, track: mappedTrack }));
      setErrors((prev) => {
        if (!prev.track) return prev;
        const next = { ...prev };
        delete next.track;
        return next;
      });
    }
  }, [initialType]);

  useEffect(() => {
    if (typeof initialTopic === 'string') {
      setActiveTopic(initialTopic.trim());
    }
  }, [initialTopic]);

  useEffect(() => {
    if (receipt && successRef.current) {
      successRef.current.focus();
    }
  }, [receipt]);

  function handleFieldChange(
    field: keyof FormValues,
    value: string
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) {
      setFormError('');
    }
  }

  function handleClearTopic() {
    setActiveTopic('');
    onClearContext?.();
  }

  function validateClient(): Record<string, string> {
    const nextErrors: Record<string, string> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!values.degree) {
      nextErrors.degree = 'Please select your degree or academic profile.';
    }
    if (!values.track) {
      nextErrors.track = 'Please choose what you are looking for.';
    }
    return nextErrors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const firstKey = Object.keys(clientErrors)[0];
      const firstEl = document.getElementById(`${uid}-${firstKey}`);
      firstEl?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          degree: values.degree,
          track: values.track,
          topic: activeTopic || undefined,
          message: values.message.trim() || undefined,
        }),
      });

      const data = (await response.json()) as
        | EnquirySuccessPayload
        | { ok: false; message?: string; errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        if (!data.ok && data.errors) {
          setErrors(data.errors);
        }
        setFormError(
          !data.ok && data.message
            ? data.message
            : 'Please check the highlighted fields and try again.'
        );
        return;
      }

      setReceipt(data);
      setErrors({});
    } catch {
      setFormError('Could not reach the enquiry endpoint. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setReceipt(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      degree: '',
      track: normalizeTrackOption(initialType),
      message: '',
    });
    setErrors({});
    setFormError('');
  }

  if (receipt) {
    const isDelivered = receipt.mode === 'delivered';
    return (
      <div className={compact ? 'enquire-form-wrap enquire-form-wrap--compact' : 'enquire-form-wrap'}>
        <div
          className="enquiry-success"
          ref={successRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
        >
          <h3>{isDelivered ? 'Enquiry received!' : 'Enquiry preview captured!'}</h3>
          <p>
            {receipt.notice ??
              (isDelivered
                ? 'Your enquiry has been sent to the SYFA mentor desk. Keep your reference ID handy.'
                : 'Your submission passed validation in preview mode without external delivery.')}
          </p>

          <div className="enquiry-summary">
            <div>
              <strong>Reference ID:</strong>{' '}
              <span style={{ fontFamily: 'var(--font-mono)' }}>{receipt.referenceId}</span>
            </div>
            <div>
              <strong>Name:</strong> {receipt.summary.name} ({receipt.summary.degree})
            </div>
            <div>
              <strong>Contact:</strong> {receipt.summary.email} · {receipt.summary.phone}
            </div>
            <div>
              <strong>Track:</strong> {receipt.summary.track}
            </div>
            {receipt.summary.topic && (
              <div>
                <strong>Selected interest:</strong> {receipt.summary.topic}
              </div>
            )}
            <div>
              <strong>Notes:</strong> {receipt.summary.message}
            </div>
          </div>

          <div>
            <button type="button" className="btn btn-jet" onClick={handleReset}>
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? 'enquire-form-wrap enquire-form-wrap--compact' : 'enquire-form-wrap'}>
      {activeTopic && (
        <div className="topic-banner" role="status" aria-live="polite">
          <span className="topic-banner-text">
            Selected interest: <strong>{activeTopic}</strong>
          </span>
          <button
            type="button"
            className="topic-banner-clear"
            onClick={handleClearTopic}
            aria-label="Clear selected interest"
          >
            Clear
          </button>
        </div>
      )}

      {formError && (
        <div
          className="field-error"
          role="alert"
          aria-live="polite"
          style={{ marginBottom: '1rem' }}
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor={`${uid}-name`}>Full Name</label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Aarav Nair"
              value={values.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-err-name` : undefined}
            />
            <span className="field-error" id={`${uid}-err-name`} role="alert">
              {errors.name ?? ''}
            </span>
          </div>

          <div className="field">
            <label htmlFor={`${uid}-email`}>Email</label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="aarav@college.edu"
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-err-email` : undefined}
            />
            <span className="field-error" id={`${uid}-err-email`} role="alert">
              {errors.email ?? ''}
            </span>
          </div>

          <div className="field">
            <label htmlFor={`${uid}-phone`}>Phone or WhatsApp</label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${uid}-err-phone` : undefined}
            />
            <span className="field-error" id={`${uid}-err-phone`} role="alert">
              {errors.phone ?? ''}
            </span>
          </div>

          <div className="field">
            <label htmlFor={`${uid}-degree`}>Degree &amp; Branch</label>
            <select
              id={`${uid}-degree`}
              name="degree"
              value={values.degree}
              onChange={(e) => handleFieldChange('degree', e.target.value)}
              required
              aria-invalid={Boolean(errors.degree)}
              aria-describedby={errors.degree ? `${uid}-err-degree` : undefined}
            >
              <option value="">Choose your profile</option>
              {DEGREE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="field-error" id={`${uid}-err-degree`} role="alert">
              {errors.degree ?? ''}
            </span>
          </div>

          <div className="field field--full">
            <label htmlFor={`${uid}-track`}>What Are You Looking For?</label>
            <select
              id={`${uid}-track`}
              name="track"
              value={values.track}
              onChange={(e) => handleFieldChange('track', e.target.value)}
              required
              aria-invalid={Boolean(errors.track)}
              aria-describedby={errors.track ? `${uid}-err-track` : undefined}
            >
              <option value="">Select a studio track</option>
              {TRACK_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="field-error" id={`${uid}-err-track`} role="alert">
              {errors.track ?? ''}
            </span>
          </div>

          <div className="field field--full">
            <label htmlFor={`${uid}-message`}>Message / Timeline</label>
            <textarea
              id={`${uid}-message`}
              name="message"
              rows={compact ? 3 : 4}
              placeholder="Share your project idea, team size, semester review dates, or preferred batch timing..."
              value={values.message}
              onChange={(e) => handleFieldChange('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${uid}-err-message` : undefined}
            />
            <span className="field-error" id={`${uid}-err-message`} role="alert">
              {errors.message ?? ''}
            </span>
          </div>
        </div>

        <div className="form-submit-row">
          <button
            type="submit"
            className="btn btn-ultramarine"
            disabled={submitting}
          >
            {submitting ? 'Sending enquiry…' : 'Send my enquiry'}
          </button>
          <span className="form-honesty">
            Includes instant reference ID confirmation for follow-up with our mentor desk.
          </span>
        </div>
      </form>
    </div>
  );
}

export default EnquiryForm;
