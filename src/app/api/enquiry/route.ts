import { NextResponse } from 'next/server';

interface EnquiryPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  degree?: unknown;
  track?: unknown;
  topic?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function generateReferenceId(): string {
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `SYFA-PREV-${timePart}${randomPart}`;
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Invalid JSON request body.',
        errors: { form: 'Please submit valid form data.' },
      },
      { status: 400 }
    );
  }

  const name = sanitizeText(payload.name, 120);
  const email = sanitizeText(payload.email, 160);
  const phone = sanitizeText(payload.phone, 40);
  const degree = sanitizeText(payload.degree, 80);
  const track = sanitizeText(payload.track, 100);
  const topic = sanitizeText(payload.topic, 160);
  const message = sanitizeText(payload.message, 1200);

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!degree) {
    errors.degree = 'Please select your degree or academic profile.';
  }

  if (!track) {
    errors.track = 'Please select what you are looking for.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please correct the highlighted fields and try again.',
        errors,
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId();
  const receivedAt = new Date().toISOString();

  return NextResponse.json(
    {
      ok: true,
      mode: 'local-preview' as const,
      referenceId,
      receivedAt,
      summary: {
        name,
        email,
        phone,
        degree,
        track,
        topic: topic || null,
        message: message || 'No additional timeline notes provided.',
      },
      notice:
        'Local preview confirmation only. No external email, SMS, or WhatsApp message was transmitted.',
    },
    { status: 200 }
  );
}
