import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { KeyboardDoneBar } from '@/components/keyboard-done-bar';
import { PressableScale } from '@/components/pressable-scale';
import { Screen, SectionHeader } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTraining } from '@/context/training-context';
import { useTheme } from '@/hooks/use-theme';
import { dayIndex, getChallenge, runSummary } from '@/lib/challenges';
import { goBackOrHome } from '@/lib/navigation';
import { nextProgramDay } from '@/lib/program';
import { startOfDay, weekStreak } from '@/lib/streak';
import { formatSessionDate, startOfWeek } from '@/lib/time';

export const FEELINGS = ['Rough', 'Low', 'OK', 'Good', 'Great'] as const;
const NOTE_ID = 'check-in-note';

/**
 * The daily or weekly check-in: where you stand today (or this week), how you feel, and a note.
 * Opened from the reminder notifications, the Train tab and the Me tab.
 */
export default function CheckInScreen() {
  const theme = useTheme();
  const { weekly } = useLocalSearchParams<{ weekly?: string }>();
  const isWeekly = weekly === '1';
  const { sessions, challenge: run, program, checkIns, addCheckIn } = useTraining();
  const [feeling, setFeeling] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [now] = useState(() => Date.now());

  const today = sessions.filter((s) => s.startedAt >= startOfDay(now));
  const week = sessions.filter((s) => s.startedAt >= startOfWeek(now));
  const minutes = (list: typeof sessions) =>
    Math.round(list.reduce((sum, s) => sum + Math.max(0, s.finishedAt - s.startedAt), 0) / 60000);
  const challenge = run ? getChallenge(run.challengeId) : undefined;
  const todayTasks =
    challenge && run
      ? runSummary(challenge, run, sessions, now).days[Math.min(challenge.days - 1, dayIndex(run, now))]
      : null;
  const next = program ? nextProgramDay(program) : null;

  const save = () => {
    if (feeling === null) return;
    addCheckIn({ feeling, note });
    goBackOrHome();
  };

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          {isWeekly ? 'Weekly check-in' : 'Daily check-in'}
        </ThemedText>
        <ThemedText type="title">{isWeekly ? 'Your week' : 'Your day'}</ThemedText>
      </View>

      <Card>
        {isWeekly ? (
          <>
            <ThemedText type="heading">
              {week.length} {week.length === 1 ? 'session' : 'sessions'} · {minutes(week)} min
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {weekStreak(
                sessions.map((s) => s.startedAt),
                now,
              )}{' '}
              weeks in a row with at least one session.
            </ThemedText>
          </>
        ) : (
          <>
            <ThemedText type="heading">
              {today.length === 0
                ? 'No sessions yet today'
                : `${today.length} ${today.length === 1 ? 'session' : 'sessions'} · ${minutes(today)} min`}
            </ThemedText>
            {today.length === 0 && (
              <ThemedText type="small" themeColor="textSecondary">
                There’s still time. Even a 5-minute stretch counts.
              </ThemedText>
            )}
          </>
        )}
        {todayTasks && challenge && (
          <ThemedText type="small" themeColor="textSecondary">
            {challenge.name}: {todayTasks.tasks.filter((t) => t.done).length} of {todayTasks.tasks.length} tasks done
            today.
          </ThemedText>
        )}
        {next && program && (
          <ThemedText type="small" themeColor="textSecondary">
            Next in your program: {program.days[next.day].name}, week {next.week}.
          </ThemedText>
        )}
        <View style={styles.row}>
          {todayTasks && challenge && (
            <Button
              title="Challenge"
              compact
              variant="secondary"
              style={styles.flex}
              onPress={() => router.push({ pathname: '/challenge/[id]', params: { id: challenge.id } })}
            />
          )}
          <Button
            title="Start a session"
            compact
            variant="secondary"
            style={styles.flex}
            onPress={() => router.navigate('/cardio')}
          />
        </View>
      </Card>

      <View style={styles.group}>
        <SectionHeader title={isWeekly ? 'How was your week?' : 'How are you feeling?'} />
        <View style={styles.row}>
          {FEELINGS.map((label, i) => {
            const selected = feeling === i + 1;
            return (
              <PressableScale
                key={label}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => setFeeling(i + 1)}
                style={[
                  styles.feeling,
                  {
                    backgroundColor: selected ? theme.tint : theme.backgroundElement,
                    borderColor: selected ? theme.tint : theme.border,
                  },
                ]}>
                <ThemedText type="mono" style={{ color: selected ? theme.onTint : theme.text }}>
                  {i + 1}
                </ThemedText>
                <ThemedText type="small" style={{ color: selected ? theme.onTint : theme.textSecondary }}>
                  {label}
                </ThemedText>
              </PressableScale>
            );
          })}
        </View>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="A note for yourself (optional)"
          placeholderTextColor={theme.textSecondary}
          multiline
          maxLength={500}
          inputAccessoryViewID={NOTE_ID}
          style={[
            styles.note,
            { color: theme.text, backgroundColor: theme.backgroundElement, borderColor: theme.border },
          ]}
        />
        <KeyboardDoneBar id={NOTE_ID} />
        <Button title="Save check-in" disabled={feeling === null} onPress={save} />
      </View>

      {checkIns.length > 0 && (
        <View style={styles.group}>
          <SectionHeader title="Recent check-ins" />
          {checkIns.slice(0, 7).map((entry) => (
            <View key={entry.id} style={[styles.past, { borderColor: theme.border }]}>
              <ThemedText type="smallBold">
                {FEELINGS[entry.feeling - 1]} · {formatSessionDate(entry.at, now)}
              </ThemedText>
              {entry.note && (
                <ThemedText type="small" themeColor="textSecondary">
                  {entry.note}
                </ThemedText>
              )}
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.two },
  group: { gap: Spacing.two },
  row: { flexDirection: 'row', gap: Spacing.two },
  flex: { flex: 1 },
  feeling: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderRadius: Radius.control,
  },
  note: {
    minHeight: 88,
    borderWidth: 1,
    borderRadius: Radius.control,
    padding: Spacing.three,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  past: { gap: 2, paddingVertical: Spacing.two, borderBottomWidth: 1 },
});
