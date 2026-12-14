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

interface EnquirySummary {
  name: string;
  email: string;
  phone: string;
  degree: string;
  track: string;
  topic: string | null;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function generateReferenceId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function sendViaResend(
  referenceId: string,
  receivedAt: string,
  summary: EnquirySummary
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() ||
    (process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim().endsWith('.example')
      ? ''
      : process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim());

  if (!apiKey || !toEmail) {
    throw new Error('Resend configuration incomplete');
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'SYFA Studio <onboarding@resend.dev>';

  const subject = `[${referenceId}] New ${summary.track} enquiry from ${summary.name}`;
  const html = `
    <h2>New SYFA Studio Enquiry</h2>
    <p><strong>Reference:</strong> ${escapeHtml(referenceId)}<br />
    <strong>Received:</strong> ${escapeHtml(receivedAt)}</p>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(summary.name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(summary.email)}</td></tr>
      <tr><td><strong>Phone / WhatsApp</strong></td><td>${escapeHtml(summary.phone)}</td></tr>
      <tr><td><strong>Degree</strong></td><td>${escapeHtml(summary.degree)}</td></tr>
      <tr><td><strong>Track</strong></td><td>${escapeHtml(summary.track)}</td></tr>
      <tr><td><strong>Topic</strong></td><td>${escapeHtml(summary.topic ?? 'None specified')}</td></tr>
      <tr><td><strong>Message</strong></td><td>${escapeHtml(summary.message)}</td></tr>
    </table>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: summary.email,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend failed (${res.status}): ${detail}`);
  }
}

async function sendViaWebhook(
  webhookUrl: string,
  referenceId: string,
  receivedAt: string,
  summary: EnquirySummary
): Promise<void> {
  const lines = [
    `New SYFA Enquiry (${referenceId})`,
    `Name: ${summary.name} (${summary.degree})`,
    `Contact: ${summary.email} | ${summary.phone}`,
    `Track: ${summary.track}`,
    summary.topic ? `Topic: ${summary.topic}` : null,
    `Message: ${summary.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: lines,
      content: lines,
      referenceId,
      receivedAt,
      enquiry: summary,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Webhook failed (${res.status}): ${detail}`);
  }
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

  const summary: EnquirySummary = {
    name,
    email,
    phone,
    degree,
    track,
    topic: topic || null,
    message: message || 'No additional timeline notes provided.',
  };

  const resendEnabled = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      (process.env.ENQUIRY_TO_EMAIL?.trim() ||
        (process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() &&
          !process.env.NEXT_PUBLIC_CONTACT_EMAIL.trim().endsWith('.example')))
  );
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const hasDeliveryChannel = resendEnabled || Boolean(webhookUrl);

  const referenceId = generateReferenceId(hasDeliveryChannel ? 'SYFA-ENQ' : 'SYFA-PREV');
  const receivedAt = new Date().toISOString();

  if (hasDeliveryChannel) {
    const tasks: Promise<void>[] = [];
    if (resendEnabled) {
      tasks.push(sendViaResend(referenceId, receivedAt, summary));
    }
    if (webhookUrl) {
      tasks.push(sendViaWebhook(webhookUrl, referenceId, receivedAt, summary));
    }

    const results = await Promise.allSettled(tasks);
    const anySucceeded = results.some((result) => result.status === 'fulfilled');

    if (!anySucceeded) {
      console.error('Enquiry delivery failed:', results);
      return NextResponse.json(
        {
          ok: false,
          message:
            'Unable to deliver your enquiry right now. Please try again or reach us directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: 'delivered' as const,
        referenceId,
        receivedAt,
        summary,
        notice: 'Your enquiry has been received by our mentor desk.',
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      mode: 'local-preview' as const,
      referenceId,
      receivedAt,
      summary,
      notice:
        'Preview mode: validated without external delivery. Set RESEND_API_KEY + ENQUIRY_TO_EMAIL or ENQUIRY_WEBHOOK_URL in Vercel to enable live delivery.',
    },
    { status: 200 }
  );
}
