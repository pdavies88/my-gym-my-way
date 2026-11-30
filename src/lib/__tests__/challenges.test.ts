import { describe, expect, it } from '@jest/globals';

import { CHALLENGES, dayIndex, getChallenge, restDaysThisWeek, runSummary, startRun } from '../challenges';
import type { SessionLog } from '../storage/schemas';

const at = (day: number, hour = 9) => new Date(2026, 10, day, hour).getTime();
const log = (startedAt: number, minutes: number, kind?: SessionLog['kind']): SessionLog => ({
  id: `${startedAt}-${kind ?? 'strength'}`,
  name: 'Session',
  exerciseIds: [],
  completedIds: [],
  startedAt,
  finishedAt: startedAt + minutes * 60000,
  ...(kind ? { kind } : {}),
});

const commit = getChallenge('commit-75')!;
const soft = getChallenge('soft-30')!;

describe('challenges', () => {
  it('have their own names, unique ids and at least one task each', () => {
    expect(new Set(CHALLENGES.map((c) => c.id)).size).toBe(CHALLENGES.length);
    for (const c of CHALLENGES) {
      expect(c.tasks.length).toBeGreaterThan(0);
      expect(c.name).not.toMatch(/hard|soft$/i);
    }
  });

  it('counts calendar days, whatever hour the run started', () => {
    const run = startRun('commit-75', at(1, 23));
    expect(dayIndex(run, at(1, 6))).toBe(0);
    expect(dayIndex(run, at(2, 0))).toBe(1);
    expect(dayIndex(run, at(10, 12))).toBe(9);
  });
});

describe('75-Day Commit', () => {
  it('ticks training and recovery from logged sessions, and manual tasks by hand', () => {
    const run = startRun('commit-75', at(1));
    run.ticks['0'] = ['outdoors', 'water'];
    const sessions = [log(at(1, 7), 30), log(at(1, 18), 20, 'cardio'), log(at(1, 21), 5, 'stretch')];
    const summary = runSummary(commit, run, sessions, at(1, 22));
    expect(summary.days[0].state).toBe('done');
    expect(summary.day).toBe(1);
  });

  it('leaves today open until every task is done', () => {
    const run = startRun('commit-75', at(1));
    const summary = runSummary(commit, run, [log(at(1, 7), 50)], at(1, 22));
    expect(summary.days[0].state).toBe('today');
    expect(summary.days[0].tasks.find((t) => t.task.id === 'train-45')!.done).toBe(true);
    expect(summary.brokenOnDay).toBeNull();
  });

  it('breaks on the first missed day, and carrying on clears it', () => {
    const run = startRun('commit-75', at(1));
    const summary = runSummary(commit, run, [], at(3));
    expect(summary.brokenOnDay).toBe(1);
    expect(summary.missedDays).toBe(2);
    expect(runSummary(commit, { ...run, carriedOnFrom: 2 }, [], at(3)).brokenOnDay).toBeNull();
  });

  it('finishes after its last day', () => {
    const run = startRun('commit-75', at(1));
    expect(runSummary(commit, run, [], at(1) + 75 * 86400000).finished).toBe(true);
  });
});

describe('30-Day Soft Reset', () => {
  it('never breaks, counts rest days as done, and allows one a week', () => {
    const run = { ...startRun('soft-30', at(1)), restDays: [2] };
    const summary = runSummary(soft, run, [], at(5));
    expect(summary.brokenOnDay).toBeNull();
    expect(summary.days[2].state).toBe('rest');
    expect(summary.doneDays).toBe(1);
    expect(restDaysThisWeek(run, 4)).toBe(1);
    expect(restDaysThisWeek(run, 8)).toBe(0);
  });

  it('does not count a stretch as the day’s session', () => {
    const run = startRun('soft-30', at(1));
    const day = runSummary(soft, run, [log(at(1), 10, 'stretch')], at(1, 20)).days[0];
    expect(day.tasks.find((t) => t.task.id === 'move')!.done).toBe(false);
    expect(day.tasks.find((t) => t.task.id === 'recover')!.done).toBe(true);
  });
});
