import { z } from 'zod';

/**
 * Booking enquiry schema and email composition.
 *
 * Kept free of Next.js imports so it can be unit-tested directly and reused by
 * the API route without pulling in server-only modules.
 */

export const bookingSchema = z.object({
  name:       z.string().min(2),
  email:      z.string().email(),
  phone:      z.string().optional(),
  date:       z.string(),
  experience: z.string(),
  groupSize:  z.string(),
  dietary:    z.string().optional(),
  message:    z.string().optional(),
  locale:     z.enum(['en', 'es', 'fa']),
});

export type BookingPayload = z.infer<typeof bookingSchema>;

export interface EmailMessage {
  subject: string;
  text: string;
}

const OPTIONAL = '—';

/** Enquiry notification sent to the Heaven Flow team. */
export function buildEnquiryEmail(data: BookingPayload): EmailMessage {
  const subject = `New enquiry: ${data.experience} — ${data.date}`;
  const lines = [
    `Name:        ${data.name}`,
    `Email:       ${data.email}`,
    `Phone:       ${data.phone?.trim() || OPTIONAL}`,
    `Date:        ${data.date}`,
    `Experience:  ${data.experience}`,
    `Group size:  ${data.groupSize}`,
    `Dietary:     ${data.dietary?.trim() || OPTIONAL}`,
    `Locale:      ${data.locale}`,
    '',
    'Message:',
    data.message?.trim() || OPTIONAL,
  ];
  return { subject, text: lines.join('\n') };
}

/** Acknowledgement sent to the guest, in their own language. */
export function buildAckEmail(data: BookingPayload): EmailMessage {
  const subject = {
    en: 'Your Heaven Flow enquiry has been received',
    es: 'Hemos recibido tu consulta de Heaven Flow',
    fa: 'درخواست شما در هیون فلو دریافت شد',
  }[data.locale];

  const text = {
    en: `Dear ${data.name},\n\nThank you for reaching out about ${data.experience} on ${data.date}. Someone from the Heaven Flow team will be in touch within 24 hours.\n\n— The Heaven Flow Team`,
    es: `Estimado/a ${data.name},\n\nGracias por contactarnos sobre ${data.experience} el ${data.date}. Alguien del equipo se pondrá en contacto contigo en 24 horas.\n\n— El Equipo de Heaven Flow`,
    fa: `${data.name} عزیز،\n\nاز اینکه دربارهٔ ${data.experience} در ${data.date} با ما تماس گرفتید سپاسگزاریم. یکی از اعضای تیم هیون فلو ظرف ۲۴ ساعت با شما تماس می‌گیرد.\n\n— تیم هیون فلو`,
  }[data.locale];

  return { subject, text };
}

/**
 * Where enquiries are delivered. Falls back to the admin address so a single
 * `ADMIN_EMAIL` is enough to get the form working.
 */
export function bookingInbox(): string | undefined {
  return process.env.BOOKING_INBOX ?? process.env.ADMIN_EMAIL ?? process.env.EMAIL_FROM;
}
