import { describe, expect, it } from '@jest/globals';

import { startRun } from '../challenges';
import { planReminders, PLAN_DAYS, REMINDER_PREFIX } from '../reminders';
import type { SessionLog } from '../storage/schemas';

// Wednesday, November 18, 2026, 8 AM.
const now = new Date(2026, 10, 18, 8).getTime();
const session = (startedAt: number): SessionLog => ({
  id: 's',
  name: 'Workout',
  exerciseIds: [],
  completedIds: [],
  startedAt,
  finishedAt: startedAt + 1,
});
const base = { sessions: [], program: null, challenge: null, now };

describe('planReminders', () => {
  it('plans nothing until a reminder is turned on', () => {
    expect(planReminders({ ...base, reminders: undefined })).toEqual([]);
    expect(planReminders({ ...base, reminders: {} })).toEqual([]);
  });

  it('plans workout reminders on the chosen days only, never in the past', () => {
    // Monday, Wednesday and Friday at 7 AM. Today's 7 AM has passed.
    const planned = planReminders({ ...base, reminders: { workout: { minutes: 7 * 60, days: [1, 3, 5] } } });
    expect(planned.every((r) => r.at > now && r.id.startsWith(`${REMINDER_PREFIX}workout`))).toBe(true);
    expect(planned.map((r) => new Date(r.at).getDay()).every((d) => [1, 3, 5].includes(d))).toBe(true);
    expect(planned.every((r) => new Date(r.at).getHours() === 7)).toBe(true);
    // Fri 20, Mon 23, Wed 25, Fri 27 and Mon 30. Today (Wed 18) at 7 AM has passed.
    expect(planned.length).toBe(5);
  });

  it('skips today’s workout reminder once you’ve trained', () => {
    const reminders = { workout: { minutes: 18 * 60, days: [0, 1, 2, 3, 4, 5, 6] } };
    const before = planReminders({ ...base, reminders });
    const after = planReminders({ ...base, reminders, sessions: [session(now - 3600000)] });
    expect(before.length).toBe(PLAN_DAYS);
    expect(after.length).toBe(PLAN_DAYS - 1);
  });

  it('names the challenge day in the evening check-in', () => {
    const planned = planReminders({
      ...base,
      challenge: startRun('commit-75', now),
      reminders: { checkIn: { minutes: 20 * 60 } },
    });
    expect(planned[0].title).toBe('Day 1 of 75-Day Commit');
    expect(planned[1].title).toBe('Day 2 of 75-Day Commit');
    expect(planned[0].url).toBe('/check-in');
  });

  it('plans the weekly check-in on Sundays', () => {
    const planned = planReminders({ ...base, reminders: { weekly: true } });
    expect(planned.length).toBe(2);
    expect(planned.every((r) => new Date(r.at).getDay() === 0)).toBe(true);
  });

  it('gives every reminder a unique id', () => {
    const planned = planReminders({
      ...base,
      reminders: { workout: { minutes: 420, days: [0, 1, 2, 3, 4, 5, 6] }, checkIn: { minutes: 1200 }, weekly: true },
    });
    expect(new Set(planned.map((r) => r.id)).size).toBe(planned.length);
  });
});
