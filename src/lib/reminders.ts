import { dayIndex, getChallenge } from './challenges';
import { nextProgramDay } from './program';
import type { ChallengeRun, Program, SessionLog, Settings } from './storage/schemas';
import { startOfDay } from './streak';

/** Reminders are planned this many days ahead. Opening the app plans them again. */
export const PLAN_DAYS = 14;
/** Weekly check-ins arrive on Sunday at 6 PM. */
const WEEKLY_DAY = 0;
const WEEKLY_MINUTES = 18 * 60;
/** Every reminder id starts with this, so the app only ever clears its own reminders. */
export const REMINDER_PREFIX = 'reminder-';

export interface PlannedReminder {
  id: string;
  at: number;
  title: string;
  body: string;
  /** The screen to open when the reminder is tapped. */
  url: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const atMinutes = (day: number, minutes: number) => {
  const date = new Date(day);
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return date.getTime();
};

/**
 * Every reminder for the next two weeks, from the person's reminder settings. Each is a single
 * dated notification, so a workout reminder can skip a day you've already trained. All are off
 * unless turned on.
 */
export function planReminders({
  reminders,
  sessions,
  program,
  challenge,
  now,
}: {
  reminders: Settings['reminders'];
  sessions: readonly SessionLog[];
  program: Program | null;
  challenge: ChallengeRun | null;
  now: number;
}): PlannedReminder[] {
  if (!reminders) return [];
  const planned: PlannedReminder[] = [];
  const trainedToday = sessions.some((s) => s.startedAt >= startOfDay(now));
  const next = program ? nextProgramDay(program) : null;
  const nextName = program && next ? program.days[next.day].name : null;
  const challengeDef = challenge ? getChallenge(challenge.challengeId) : undefined;

  for (let offset = 0; offset < PLAN_DAYS; offset++) {
    // Midday then back to midnight, so a daylight saving change can't skip or repeat a day.
    const day = startOfDay(startOfDay(now) + offset * DAY_MS + DAY_MS / 2);
    const weekday = new Date(day).getDay();
    const date = new Date(day);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

    const workout = reminders.workout;
    if (workout && workout.days.includes(weekday) && !(offset === 0 && trainedToday)) {
      planned.push({
        id: `${REMINDER_PREFIX}workout-${key}`,
        at: atMinutes(day, workout.minutes),
        title: 'Time to train',
        body: nextName ? `Up next: ${nextName}. Tap to start.` : 'Pick a workout or a quick session. Tap to start.',
        url: nextName ? '/start?program=next' : '/',
      });
    }

    if (reminders.checkIn) {
      const challengeDay = challenge && challengeDef ? dayIndex(challenge, day) + 1 : 0;
      const inChallenge = challengeDef && challengeDay >= 1 && challengeDay <= challengeDef.days;
      planned.push({
        id: `${REMINDER_PREFIX}check-in-${key}`,
        at: atMinutes(day, reminders.checkIn.minutes),
        title: inChallenge ? `Day ${challengeDay} of ${challengeDef.name}` : 'Daily check-in',
        body: inChallenge
          ? 'Check off today’s tasks and how you feel.'
          : 'How did today go? Take 10 seconds to check in.',
        url: '/check-in',
      });
    }

    if (reminders.weekly && weekday === WEEKLY_DAY) {
      planned.push({
        id: `${REMINDER_PREFIX}weekly-${key}`,
        at: atMinutes(day, WEEKLY_MINUTES),
        title: 'Your weekly check-in',
        body: 'See your week and set up the next one.',
        url: '/check-in?weekly=1',
      });
    }
  }
  return planned.filter((r) => r.at > now).sort((a, b) => a.at - b.at);
}

/** "7:00 AM", for minutes after midnight. */
export function formatMinutes(minutes: number): string {
  return new Date(atMinutes(Date.now(), minutes)).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}
