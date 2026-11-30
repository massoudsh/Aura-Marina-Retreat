/**
 * Availability + payment planning logic.
 *
 * Sessions are derived deterministically from a date so the server render and
 * the client render always agree. Values are computed on the server and passed
 * down as props; never call these from a component body that runs on both sides
 * without a fixed `from` date.
 */

export type SessionStatus = 'open' | 'last';

export interface Session {
  /** ISO calendar date, `YYYY-MM-DD`. */
  iso: string;
  spotsLeft: number;
  status: SessionStatus;
}

export const MAX_GUESTS = 10;

/** Thursday, Friday, Saturday — matches the operating week. */
const SESSION_WEEKDAYS = [4, 5, 6];

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/** Upcoming bookable sessions with a stable, deterministic spot count. */
export function getUpcomingSessions(from: Date = new Date(), limit = 8): Session[] {
  const sessions: Session[] = [];
  const start = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate());

  for (let offset = 1; offset <= 60 && sessions.length < limit; offset += 1) {
    const day = new Date(start + offset * 86400000);
    if (!SESSION_WEEKDAYS.includes(day.getUTCDay())) continue;

    const iso = day.toISOString().slice(0, 10);
    const spotsLeft = (hashString(iso) % MAX_GUESTS) + 1;
    sessions.push({ iso, spotsLeft, status: spotsLeft <= 2 ? 'last' : 'open' });
  }

  return sessions;
}

// ─── Payment plans ──────────────────────────────────────────────────────────

export type PaymentPlanId = 'full' | 'deposit' | 'installments';

export interface PaymentPlan {
  id: PaymentPlanId;
  /** Fraction of the total charged today. */
  dueNow: number;
  /** Fractions charged after today; they sum to `1 - dueNow`. */
  later: number[];
}

export const PAYMENT_PLANS: Record<PaymentPlanId, PaymentPlan> = {
  full: { id: 'full', dueNow: 1, later: [] },
  deposit: { id: 'deposit', dueNow: 0.3, later: [0.7] },
  installments: { id: 'installments', dueNow: 1 / 3, later: [1 / 3, 1 / 3] },
};

export function roundMoney(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export interface PlanBreakdown {
  total: number;
  dueNow: number;
  later: number[];
}

/** Split a total across a plan, rounding to cents and correcting drift. */
export function splitPayment(total: number, plan: PaymentPlan): PlanBreakdown {
  const dueNow = roundMoney(total * plan.dueNow);
  const later = plan.later.map((share) => roundMoney(total * share));
  const sum = roundMoney(dueNow + later.reduce((a, b) => a + b, 0));
  const drift = roundMoney(total - sum);
  if (drift !== 0) {
    if (later.length) later[later.length - 1] = roundMoney(later[later.length - 1] + drift);
    else return { total: roundMoney(total), dueNow: roundMoney(dueNow + drift), later };
  }
  return { total: roundMoney(total), dueNow, later };
}

// ─── Cancellation tiers ─────────────────────────────────────────────────────

export type CancellationTierId = 'flexible' | 'partial' | 'final';

export interface CancellationTier {
  id: CancellationTierId;
  /** Number of days before the session the tier applies from. */
  daysBefore: number;
  refundShare: number;
}

export const CANCELLATION_TIERS: CancellationTier[] = [
  { id: 'flexible', daysBefore: 14, refundShare: 1 },
  { id: 'partial', daysBefore: 7, refundShare: 0.5 },
  { id: 'final', daysBefore: 0, refundShare: 0 },
];
