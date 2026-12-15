import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ProgressBar } from '@/components/progress-bar';
import { Screen, SectionHeader } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { SourcesLink } from '@/components/sources-link';
import { Spacing } from '@/constants/theme';
import { useTraining } from '@/context/training-context';
import { useTheme } from '@/hooks/use-theme';
import {
  dayIndex,
  getChallenge,
  restDaysThisWeek,
  runSummary,
  type Challenge,
  type DayState,
  type DayStatus,
} from '@/lib/challenges';
import type { ChallengeRun } from '@/lib/storage/schemas';

export default function ChallengeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { challenge: run } = useTraining();
  const challenge = getChallenge(id);

  if (!challenge) {
    return (
      <Screen tab={false}>
        <ThemedText themeColor="textSecondary">Challenge not found.</ThemedText>
      </Screen>
    );
  }
  return run?.challengeId === challenge.id ? (
    <ChallengeProgress challenge={challenge} run={run} />
  ) : (
    <ChallengeIntro challenge={challenge} other={run} />
  );
}

/** The rules and the daily tasks, with a button to start. */
function ChallengeIntro({ challenge, other }: { challenge: Challenge; other: ChallengeRun | null }) {
  const colors = useTheme();
  const { startChallenge } = useTraining();
  const otherName = other ? getChallenge(other.challengeId)?.name : undefined;

  const start = () => {
    if (!otherName) return startChallenge(challenge.id);
    Alert.alert(`End ${otherName}?`, `Only one challenge runs at a time. Starting ${challenge.name} ends it.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: `Start ${challenge.name}`, onPress: () => startChallenge(challenge.id) },
    ]);
  };

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          {challenge.days}-day challenge
        </ThemedText>
        <ThemedText type="title">{challenge.name}</ThemedText>
        <ThemedText themeColor="textSecondary">{challenge.tagline}</ThemedText>
      </View>

      <View style={styles.group}>
        <SectionHeader title="Every day" />
        <Card>
          {challenge.tasks.map((task) => (
            <View key={task.id} style={styles.taskRow}>
              <Icon
                name={
                  task.check.kind === 'manual'
                    ? { ios: 'hand.tap', android: 'touch_app' }
                    : { ios: 'bolt.fill', android: 'bolt' }
                }
                size={18}
                color={colors.tint}
              />
              <View style={styles.flex}>
                <ThemedText type="smallBold">{task.label}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {task.detail}
                </ThemedText>
              </View>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.group}>
        <SectionHeader title="The rules" />
        <Card>
          {challenge.rules.map((rule) => (
            <ThemedText key={rule} type="small">
              • {rule}
            </ThemedText>
          ))}
        </Card>
      </View>

      <Card>
        <ThemedText type="smallBold">Before you start</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Check with a doctor before a new challenge, especially if you have a health condition, an injury or are
          pregnant. Scale every task to what is safe for you, and rest when you’re sick or hurt. Stop if you feel chest
          pain or pressure, dizziness, or shortness of breath that’s unusual for you. This is general fitness guidance,
          not medical advice.
        </ThemedText>
        <SourcesLink />
      </Card>

      <Button title={`Start ${challenge.name}`} icon={{ ios: 'flag.fill', android: 'flag' }} onPress={start} />
    </Screen>
  );
}

/** Where the run stands: today's tasks, every day so far, and what to do after a missed day. */
function ChallengeProgress({ challenge, run }: { challenge: Challenge; run: ChallengeRun }) {
  const colors = useTheme();
  const { sessions, toggleChallengeTask, toggleRestDay, restartChallenge, carryOnChallenge, endChallenge } =
    useTraining();
  // "Now" refreshes when the screen gains focus, so it moves to a new day without a restart.
  const [now, setNow] = useState(() => Date.now());
  useFocusEffect(useCallback(() => setNow(Date.now()), []));

  const summary = runSummary(challenge, run, sessions, now);
  const todayIndex = Math.min(challenge.days - 1, dayIndex(run, now));
  const today = summary.days[todayIndex];
  const canRest =
    challenge.restDaysPerWeek > 0 &&
    !summary.finished &&
    (today.state === 'rest' || restDaysThisWeek(run, todayIndex) < challenge.restDaysPerWeek);

  const end = () =>
    Alert.alert(`End ${challenge.name}?`, 'Your logged sessions stay in History.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'End challenge', style: 'destructive', onPress: endChallenge },
    ]);

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          {summary.finished ? 'Complete' : `Day ${summary.day} of ${challenge.days}`}
          {run.attempt > 1 ? ` · attempt ${run.attempt}` : ''}
        </ThemedText>
        <ThemedText type="title">{challenge.name}</ThemedText>
        <ProgressBar progress={summary.doneDays / challenge.days} />
        <ThemedText type="small" themeColor="textSecondary">
          {summary.doneDays} of {challenge.days} days done
          {summary.missedDays > 0 ? ` · ${summary.missedDays} missed` : ''}
        </ThemedText>
      </View>

      {summary.brokenOnDay !== null && !summary.finished && (
        <Card accent>
          <ThemedText type="heading">You missed day {summary.brokenOnDay}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            The rules say start again from day 1. Or keep going and count the days you do. Your call.
          </ThemedText>
          <View style={styles.row}>
            <Button title="Start again" compact style={styles.flex} onPress={restartChallenge} />
            <Button
              title="Keep going"
              compact
              variant="secondary"
              style={styles.flex}
              onPress={() => carryOnChallenge(todayIndex)}
            />
          </View>
        </Card>
      )}

      {summary.finished ? (
        <Card accent>
          <ThemedText type="heading">You finished {challenge.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {summary.doneDays} of {challenge.days} days done. Take it again, or pick another plan.
          </ThemedText>
          <View style={styles.row}>
            <Button title="Go again" compact style={styles.flex} onPress={restartChallenge} />
            <Button title="Done" compact variant="secondary" style={styles.flex} onPress={endChallenge} />
          </View>
        </Card>
      ) : (
        <Animated.View entering={FadeInDown.duration(300)} style={styles.group}>
          <SectionHeader title={today.state === 'rest' ? 'Today · rest day' : 'Today'} />
          <Card>
            {today.tasks.map(({ task, done }) => {
              const manual = task.check.kind === 'manual';
              return (
                <PressableScale
                  key={task.id}
                  accessibilityRole={manual ? 'checkbox' : 'text'}
                  accessibilityState={{ checked: done, disabled: !manual }}
                  accessibilityLabel={`${task.label}. ${done ? 'Done' : manual ? 'Tap when done' : 'Ticks itself when you log it'}`}
                  disabled={!manual || today.state === 'rest'}
                  onPress={() => toggleChallengeTask(todayIndex, task.id)}
                  style={styles.taskRow}>
                  <Icon
                    name={
                      done
                        ? { ios: 'checkmark.circle.fill', android: 'check_circle' }
                        : { ios: 'circle', android: 'radio_button_unchecked' }
                    }
                    size={24}
                    color={done ? colors.tint : colors.textSecondary}
                  />
                  <View style={styles.flex}>
                    <ThemedText type="smallBold">{task.label}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {manual ? 'Tap when done' : done ? 'Done from your logged sessions' : task.detail}
                    </ThemedText>
                  </View>
                </PressableScale>
              );
            })}
          </Card>
          <View style={styles.row}>
            <Button
              title="Start a session"
              compact
              icon={{ ios: 'play.fill', android: 'play_arrow' }}
              style={styles.flex}
              onPress={() => router.navigate('/cardio')}
            />
            {canRest && (
              <Button
                title={today.state === 'rest' ? 'Undo rest day' : 'Rest day'}
                compact
                variant="secondary"
                style={styles.flex}
                onPress={() => toggleRestDay(todayIndex)}
              />
            )}
          </View>
        </Animated.View>
      )}

      <View style={styles.group}>
        <SectionHeader title="Every day" />
        <DayGrid days={summary.days} />
      </View>

      <Button title="End challenge" variant="ghost" onPress={end} />
    </Screen>
  );
}

const STATE_LABEL: Record<DayState, string> = {
  done: 'done',
  rest: 'rest day',
  missed: 'missed',
  today: 'today',
  future: 'to come',
};

/** A square for each day: filled when done, outlined for rest, dimmed when missed. */
function DayGrid({ days }: { days: DayStatus[] }) {
  const colors = useTheme();
  const fill = (state: DayState) =>
    state === 'done'
      ? colors.tint
      : state === 'missed'
        ? colors.danger
        : state === 'today'
          ? colors.backgroundSelected
          : colors.backgroundElement;
  return (
    <View style={styles.grid}>
      {days.map((day) => (
        <View
          key={day.index}
          accessibilityLabel={`Day ${day.index + 1}, ${STATE_LABEL[day.state]}`}
          style={[
            styles.cell,
            {
              backgroundColor: fill(day.state),
              borderColor: day.state === 'today' || day.state === 'rest' ? colors.tint : 'transparent',
              opacity: day.state === 'missed' ? 0.55 : 1,
            },
          ]}>
          <ThemedText style={[styles.cellText, { color: day.state === 'done' ? colors.onTint : colors.textSecondary }]}>
            {day.index + 1}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.two },
  group: { gap: Spacing.two },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.one },
  flex: { flex: 1, gap: 2 },
  row: { flexDirection: 'row', gap: Spacing.two },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  cell: { width: 38, height: 38, borderRadius: 6, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  cellText: { fontSize: 12, fontWeight: '600' },
});
