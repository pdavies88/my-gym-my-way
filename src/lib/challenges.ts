import type { ChallengeRun, SessionLog } from './storage/schemas';
import { startOfDay } from './streak';

const DAY_MS = 24 * 60 * 60 * 1000;

/** How a task is ticked: from sessions logged that day, or by hand for things the app can't see. */
export type TaskCheck =
  /** Logged training that day adds up to at least this many minutes, counting every kind of session. */
  | { kind: 'minutes'; minutes: number }
  /** At least this many separate sessions that day. */
  | { kind: 'sessions'; count: number }
  /** A stretch or mobility session that day. */
  | { kind: 'recovery' }
  | { kind: 'manual' };

export interface ChallengeTask {
  id: string;
  label: string;
  /** One line on how to do it, shown under the label. */
  detail: string;
  check: TaskCheck;
}

export interface Challenge {
  id: string;
  name: string;
  /** One line for the picker. */
  tagline: string;
  days: number;
  /** Strict: a missed day breaks the run, and you choose to restart or carry on. */
  strict: boolean;
  /** Rest days you can take each week without breaking anything. Each is a day with no tasks. */
  restDaysPerWeek: number;
  tasks: ChallengeTask[];
  /** Plain rules shown before you start. */
  rules: string[];
}

/**
 * The app's own challenges. Inspired by popular day-count challenges, but with our own rules, built
 * around what the app can track. The names are our own.
 */
export const CHALLENGES: readonly Challenge[] = [
  {
    id: 'commit-75',
    name: '75-Day Commit',
    tagline: '75 days of training, moving outside and recovering, every day. Scale it to you.',
    days: 75,
    strict: true,
    restDaysPerWeek: 0,
    tasks: [
      {
        id: 'train-45',
        label: 'Train for 45 minutes',
        detail: 'Any mix of logged sessions that adds up to 45 minutes.',
        check: { kind: 'minutes', minutes: 45 },
      },
      {
        id: 'outdoors',
        label: 'Move outside for 20 minutes',
        detail: 'A walk, run or ride outdoors. Tick it off yourself.',
        check: { kind: 'manual' },
      },
      {
        id: 'recover',
        label: 'Stretch or mobility',
        detail: 'Any session from the Recover tab. The 5-minute ones count.',
        check: { kind: 'recovery' },
      },
      {
        id: 'water',
        label: 'Drink your water',
        detail: 'Your usual daily amount. Ask your doctor if you’re unsure. Tick it off yourself.',
        check: { kind: 'manual' },
      },
    ],
    rules: [
      'Every task, every day, for 75 days.',
      'Miss a day and the run breaks. You choose: start again from day 1, or keep going and see how far you get.',
      'Logged sessions tick off training and recovery for you. Tick off the outdoor and water tasks yourself.',
      'Listen to your body. Easy sessions count, and a quiet session is still a session.',
      'Sick, hurt or worn out? Rest. Your health comes first, and "Keep going" means a missed day never stops you.',
    ],
  },
  {
    id: 'soft-30',
    name: '30-Day Soft Reset',
    tagline: '30 days of gentle consistency, with a rest day each week.',
    days: 30,
    strict: false,
    restDaysPerWeek: 1,
    tasks: [
      {
        id: 'move',
        label: 'Do one session',
        detail: 'Anything counts: a workout, cardio, a quiet session or a bootcamp.',
        check: { kind: 'sessions', count: 1 },
      },
      {
        id: 'recover',
        label: 'Stretch or mobility',
        detail: 'Any session from the Recover tab. The 5-minute ones count.',
        check: { kind: 'recovery' },
      },
      {
        id: 'water',
        label: 'Drink your water',
        detail: 'Tick it off yourself.',
        check: { kind: 'manual' },
      },
    ],
    rules: [
      'Do the daily tasks on as many days as you can. Nothing breaks if you miss one.',
      'Take one rest day each week. Mark it on the day, and it counts as done.',
      'Logged sessions tick off moving and recovery for you. Tick off water yourself.',
    ],
  },
];

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}

/** 0 for the start day, 1 the next, and so on. Uses calendar days, so the hour you started doesn't matter. */
export function dayIndex(run: Pick<ChallengeRun, 'startDay'>, at: number): number {
  return Math.round((startOfDay(at) - startOfDay(run.startDay)) / DAY_MS);
}

/** Midnight at the start of challenge day `index`. */
export function dayStart(run: Pick<ChallengeRun, 'startDay'>, index: number): number {
  // Midday then back to midnight, so a daylight saving change can't land on the wrong day.
  return startOfDay(startOfDay(run.startDay) + index * DAY_MS + DAY_MS / 2);
}

const isRecovery = (s: SessionLog) => s.kind === 'stretch' || s.kind === 'mobility';

/** Whether a task is done on a day, given that day's logged sessions and manual ticks. */
export function taskDone(task: ChallengeTask, daySessions: readonly SessionLog[], ticked: readonly string[]): boolean {
  switch (task.check.kind) {
    case 'minutes':
      return (
        daySessions.reduce((sum, s) => sum + Math.max(0, s.finishedAt - s.startedAt), 0) >= task.check.minutes * 60000
      );
    case 'sessions':
      return daySessions.filter((s) => !isRecovery(s)).length >= task.check.count;
    case 'recovery':
      return daySessions.some(isRecovery);
    case 'manual':
      return ticked.includes(task.id);
  }
}

export type DayState = 'done' | 'rest' | 'missed' | 'today' | 'future';

export interface DayStatus {
  index: number;
  state: DayState;
  tasks: { task: ChallengeTask; done: boolean }[];
}

/** One challenge day: each task's state, and whether the day is done, rested, missed or still open. */
export function dayStatus(
  challenge: Challenge,
  run: ChallengeRun,
  sessions: readonly SessionLog[],
  index: number,
  now: number,
): DayStatus {
  const start = dayStart(run, index);
  const end = dayStart(run, index + 1);
  const daySessions = sessions.filter((s) => s.startedAt >= start && s.startedAt < end);
  const ticked = run.ticks[String(index)] ?? [];
  const tasks = challenge.tasks.map((task) => ({ task, done: taskDone(task, daySessions, ticked) }));
  const today = dayIndex(run, now);
  const state: DayState = run.restDays.includes(index)
    ? 'rest'
    : tasks.every((t) => t.done)
      ? 'done'
      : index > today
        ? 'future'
        : index === today
          ? 'today'
          : 'missed';
  return { index, state, tasks };
}

/** Rest days already taken in the challenge week (days 0–6, 7–13 and so on) that holds `index`. */
export function restDaysThisWeek(run: Pick<ChallengeRun, 'restDays'>, index: number): number {
  const week = Math.floor(index / 7);
  return run.restDays.filter((d) => Math.floor(d / 7) === week).length;
}

export interface RunSummary {
  /** Today's challenge day, 1-based, capped at the length. */
  day: number;
  doneDays: number;
  missedDays: number;
  /** The first missed day, 1-based, on a strict challenge. The run is broken from there. */
  brokenOnDay: number | null;
  finished: boolean;
  days: DayStatus[];
}

export function runSummary(
  challenge: Challenge,
  run: ChallengeRun,
  sessions: readonly SessionLog[],
  now: number,
): RunSummary {
  const days = Array.from({ length: challenge.days }, (_, i) => dayStatus(challenge, run, sessions, i, now));
  const today = dayIndex(run, now);
  const doneDays = days.filter((d) => d.state === 'done' || d.state === 'rest').length;
  const missed = days.filter((d) => d.state === 'missed');
  // A missed day you chose to carry on past doesn't keep breaking the run.
  const firstMiss = missed.find((d) => d.index >= run.carriedOnFrom);
  return {
    day: Math.min(challenge.days, Math.max(1, today + 1)),
    doneDays,
    missedDays: missed.length,
    brokenOnDay: challenge.strict && firstMiss ? firstMiss.index + 1 : null,
    finished: today >= challenge.days || doneDays === challenge.days,
    days,
  };
}

/** A fresh run that starts today. */
export function startRun(challengeId: string, now: number, attempt = 1): ChallengeRun {
  return { challengeId, startDay: startOfDay(now), attempt, ticks: {}, restDays: [], carriedOnFrom: 0 };
}
