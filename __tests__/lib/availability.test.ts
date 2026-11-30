import {
  CANCELLATION_TIERS,
  MAX_GUESTS,
  PAYMENT_PLANS,
  getUpcomingSessions,
  roundMoney,
  splitPayment,
} from '@/src/lib/availability';

describe('getUpcomingSessions', () => {
  const from = new Date('2026-11-30T00:00:00Z');

  it('returns the requested number of sessions', () => {
    expect(getUpcomingSessions(from, 8)).toHaveLength(8);
  });

  it('only schedules Thursday, Friday, or Saturday', () => {
    for (const session of getUpcomingSessions(from, 8)) {
      const weekday = new Date(`${session.iso}T00:00:00Z`).getUTCDay();
      expect([4, 5, 6]).toContain(weekday);
    }
  });

  it('never schedules today or the past', () => {
    for (const session of getUpcomingSessions(from, 8)) {
      expect(session.iso > '2026-11-30').toBe(true);
    }
  });

  it('is deterministic for the same input date', () => {
    expect(getUpcomingSessions(from, 8)).toEqual(getUpcomingSessions(from, 8));
  });

  it('keeps spots within the guest cap', () => {
    for (const session of getUpcomingSessions(from, 12)) {
      expect(session.spotsLeft).toBeGreaterThanOrEqual(1);
      expect(session.spotsLeft).toBeLessThanOrEqual(MAX_GUESTS);
    }
  });

  it('marks sessions with two or fewer spots as last', () => {
    for (const session of getUpcomingSessions(from, 12)) {
      expect(session.status).toBe(session.spotsLeft <= 2 ? 'last' : 'open');
    }
  });
});

describe('splitPayment', () => {
  it('charges the full total on the full plan', () => {
    const result = splitPayment(790, PAYMENT_PLANS.full);
    expect(result.dueNow).toBe(790);
    expect(result.later).toEqual([]);
  });

  it('splits a 30% deposit and 70% balance', () => {
    const result = splitPayment(790, PAYMENT_PLANS.deposit);
    expect(result.dueNow).toBe(237);
    expect(result.later).toEqual([553]);
  });

  it('always sums back to the total, including rounding drift', () => {
    for (const total of [395, 790, 1185, 1001.5]) {
      for (const plan of Object.values(PAYMENT_PLANS)) {
        const result = splitPayment(total, plan);
        const sum = roundMoney(result.dueNow + result.later.reduce((a, b) => a + b, 0));
        expect(sum).toBe(roundMoney(total));
      }
    }
  });

  it('gives three installments on the installments plan', () => {
    const result = splitPayment(1200, PAYMENT_PLANS.installments);
    expect(result.later).toHaveLength(2);
    expect(result.dueNow + result.later[0] + result.later[1]).toBeCloseTo(1200, 2);
  });
});

describe('CANCELLATION_TIERS', () => {
  it('orders tiers from most to least generous', () => {
    expect(CANCELLATION_TIERS.map((tier) => tier.id)).toEqual(['flexible', 'partial', 'final']);
    expect(CANCELLATION_TIERS[0].refundShare).toBe(1);
    expect(CANCELLATION_TIERS[1].refundShare).toBe(0.5);
    expect(CANCELLATION_TIERS[2].refundShare).toBe(0);
  });
});
