import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  bookingInbox,
  bookingSchema,
  buildAckEmail,
  buildEnquiryEmail,
  type BookingPayload,
  type EmailMessage,
} from '@/lib/booking-email';

export async function POST(req: NextRequest) {
  let data: BookingPayload;
  try {
    data = bookingSchema.parse(await req.json());
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: err.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const delivered = await deliverEnquiry(data);

  if (!delivered) {
    // Log the full enquiry so it is never lost silently when email is off.
    console.warn('[bookings] enquiry was not emailed:\n', buildEnquiryEmail(data).text);

    // In production an undelivered enquiry must not be reported as a success,
    // otherwise the guest believes we received it when nothing was sent.
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Email delivery is not configured' }, { status: 503 });
    }
  }

  return NextResponse.json({ success: true, delivered }, { status: 201 });
}

/**
 * Emails the enquiry to the team and an acknowledgement to the guest.
 * Returns false when Resend is not configured or the request fails, so the
 * caller can surface that state rather than implying a delivery that did not
 * happen.
 */
async function deliverEnquiry(data: BookingPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const inbox = bookingInbox();
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !inbox || !from) return false;

  const team = buildEnquiryEmail(data);
  const guest = buildAckEmail(data);

  try {
    const results = await Promise.all([
      sendEmail(apiKey, from, inbox, team, data.email),
      sendEmail(apiKey, from, data.email, guest),
    ]);
    return results.every(Boolean);
  } catch (err) {
    console.error('[bookings] email delivery failed', err);
    return false;
  }
}

async function sendEmail(
  apiKey: string,
  from: string,
  to: string,
  message: EmailMessage,
  replyTo?: string
): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject: message.subject,
      text: message.text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    console.error('[bookings] Resend responded', res.status, await res.text());
  }
  return res.ok;
}
