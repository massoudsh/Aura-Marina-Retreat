/**
 * Booking API — schema validation and enquiry email composition.
 * Imports the real module so the tests cannot drift from the route.
 */
import {
  bookingInbox,
  bookingSchema,
  buildAckEmail,
  buildEnquiryEmail,
} from '@/lib/booking-email';

const valid = {
  name: 'Maria García',
  email: 'maria@example.com',
  date: '2025-08-20',
  experience: 'Sunset Harmony Package',
  groupSize: '2',
  locale: 'es' as const,
};

describe('Booking schema — valid payloads', () => {
  it('accepts a minimal valid booking', () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
  });

  it('accepts optional fields when present', () => {
    const result = bookingSchema.safeParse({
      ...valid,
      phone: '+34 600 000 000',
      dietary: 'Vegetarian',
      message: 'Looking forward to it',
    });
    expect(result.success).toBe(true);
  });

  it('accepts every supported locale', () => {
    for (const locale of ['en', 'es', 'fa']) {
      expect(bookingSchema.safeParse({ ...valid, locale }).success).toBe(true);
    }
  });

  it('preserves field values', () => {
    const result = bookingSchema.safeParse(valid);
    expect(result.success && result.data.name).toBe('Maria García');
  });
});

describe('Booking schema — invalid payloads', () => {
  it('rejects a missing name', () => {
    const { name, ...rest } = valid;
    expect(bookingSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects a one-character name', () => {
    expect(bookingSchema.safeParse({ ...valid, name: 'A' }).success).toBe(false);
  });

  it('rejects an invalid email', () => {
    const result = bookingSchema.safeParse({ ...valid, email: 'not-an-email' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].path).toContain('email');
    }
  });

  it('rejects an unsupported locale', () => {
    expect(bookingSchema.safeParse({ ...valid, locale: 'fr' }).success).toBe(false);
  });

  it('rejects a missing date', () => {
    const { date, ...rest } = valid;
    expect(bookingSchema.safeParse(rest).success).toBe(false);
  });
});

describe('buildEnquiryEmail', () => {
  const payload = bookingSchema.parse({
    ...valid,
    phone: '+34 600 000 000',
    dietary: 'Vegetarian',
    message: 'Celebrating an anniversary',
  });

  it('addresses the enquiry to the team with the date and experience', () => {
    const { subject } = buildEnquiryEmail(payload);
    expect(subject).toContain('Sunset Harmony Package');
    expect(subject).toContain('2025-08-20');
  });

  it('includes every submitted field in the body', () => {
    const { text } = buildEnquiryEmail(payload);
    expect(text).toContain('Maria García');
    expect(text).toContain('maria@example.com');
    expect(text).toContain('+34 600 000 000');
    expect(text).toContain('Vegetarian');
    expect(text).toContain('Celebrating an anniversary');
  });

  it('marks omitted optional fields with a dash', () => {
    const minimal = bookingSchema.parse(valid);
    const { text } = buildEnquiryEmail(minimal);
    expect(text).toContain('Phone:       —');
    expect(text).toContain('Dietary:     —');
  });
});

describe('buildAckEmail', () => {
  it('acknowledges a farm enquiry without reserving or requiring a date', () => {
    const enquiry = bookingSchema.parse({ ...valid, date: '', groupSize: '', experience: 'Family farm retreat', locale: 'en' });
    expect(buildEnquiryEmail(enquiry).subject).toBe('New enquiry: Family farm retreat');
    expect(buildAckEmail(enquiry).text).toContain('it does not reserve a date');
  });

  it('answers in the guest language', () => {
    const english = buildAckEmail(bookingSchema.parse({ ...valid, locale: 'en' }));
    const spanish = buildAckEmail(bookingSchema.parse({ ...valid, locale: 'es' }));
    const persian = buildAckEmail(bookingSchema.parse({ ...valid, locale: 'fa' }));

    expect(english.subject).toBe('Your Heaven Flow enquiry has been received');
    expect(spanish.subject).toBe('Hemos recibido tu consulta de Heaven Flow');
    expect(persian.subject).toBe('درخواست شما در هیون فلو دریافت شد');
  });

  it('names the guest and restates the booking', () => {
    const { text } = buildAckEmail(bookingSchema.parse(valid));
    expect(text).toContain('Maria García');
    expect(text).toContain('Sunset Harmony Package');
    expect(text).toContain('2025-08-20');
  });
});

describe('bookingInbox', () => {
  const original = { ...process.env };

  afterEach(() => {
    process.env = { ...original };
  });

  it('prefers BOOKING_INBOX', () => {
    process.env.BOOKING_INBOX = 'bookings@example.com';
    process.env.ADMIN_EMAIL = 'admin@example.com';
    expect(bookingInbox()).toBe('bookings@example.com');
  });

  it('falls back to ADMIN_EMAIL', () => {
    delete process.env.BOOKING_INBOX;
    process.env.ADMIN_EMAIL = 'admin@example.com';
    expect(bookingInbox()).toBe('admin@example.com');
  });

  it('falls back to EMAIL_FROM', () => {
    delete process.env.BOOKING_INBOX;
    delete process.env.ADMIN_EMAIL;
    process.env.EMAIL_FROM = 'hello@example.com';
    expect(bookingInbox()).toBe('hello@example.com');
  });
});
