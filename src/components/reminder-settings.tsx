import { Alert, Linking, StyleSheet, Switch, View } from 'react-native';

import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useSettings } from '@/context/settings-context';
import { useTheme } from '@/hooks/use-theme';
import { allowReminders } from '@/lib/notifications';
import { formatMinutes } from '@/lib/reminders';
import type { Settings } from '@/lib/storage/schemas';

type Reminders = NonNullable<Settings['reminders']>;

const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const STEP_MINUTES = 15;

/**
 * Opt-in reminders: a workout reminder on chosen days, a daily check-in and a weekly check-in.
 * Everything starts off. Turning one on asks for notification permission at that moment.
 */
export function ReminderSettings() {
  const { settings, updateSettings } = useSettings();
  const reminders: Reminders = settings.reminders ?? {};

  const save = (patch: Partial<Reminders>) => updateSettings({ reminders: { ...reminders, ...patch } });

  /** Turns a reminder on once permission is granted, or explains how to allow it. */
  const turnOn = async (patch: Partial<Reminders>) => {
    if (await allowReminders()) {
      save(patch);
      return;
    }
    Alert.alert('Notifications are off', 'To get reminders, allow notifications for My Gym My Way in Settings.', [
      { text: 'Not now', style: 'cancel' },
      { text: 'Open Settings', onPress: () => void Linking.openSettings() },
    ]);
  };

  return (
    <Card style={styles.card}>
      <ReminderRow
        label="Workout reminder"
        detail="A nudge on the days you choose. Skipped on days you've already trained."
        value={!!reminders.workout}
        onChange={(on) =>
          on ? void turnOn({ workout: { minutes: 7 * 60, days: [1, 3, 5] } }) : save({ workout: undefined })
        }>
        {reminders.workout && (
          <>
            <TimeStepper
              label="Workout reminder time"
              minutes={reminders.workout.minutes}
              onChange={(minutes) => save({ workout: { ...reminders.workout!, minutes } })}
            />
            <DayPicker
              days={reminders.workout.days}
              onChange={(days) => save({ workout: { ...reminders.workout!, days } })}
            />
          </>
        )}
      </ReminderRow>

      <ReminderRow
        label="Daily check-in"
        detail="An evening prompt to log how you feel and check off challenge tasks."
        value={!!reminders.checkIn}
        onChange={(on) => (on ? void turnOn({ checkIn: { minutes: 20 * 60 } }) : save({ checkIn: undefined }))}>
        {reminders.checkIn && (
          <TimeStepper
            label="Daily check-in time"
            minutes={reminders.checkIn.minutes}
            onChange={(minutes) => save({ checkIn: { minutes } })}
          />
        )}
      </ReminderRow>

      <ReminderRow
        label="Weekly check-in"
        detail="Sunday at 6 PM: your week in numbers and a moment to plan the next."
        value={!!reminders.weekly}
        onChange={(on) => (on ? void turnOn({ weekly: true }) : save({ weekly: undefined }))}
      />
    </Card>
  );
}

function ReminderRow({
  label,
  detail,
  value,
  onChange,
  children,
}: {
  label: string;
  detail: string;
  value: boolean;
  onChange: (value: boolean) => void;
  children?: React.ReactNode;
}) {
  const theme = useTheme();
  return (
    <View style={styles.reminder}>
      <View style={styles.row}>
        <View style={styles.text}>
          <ThemedText type="smallBold" style={styles.label}>
            {label}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {detail}
          </ThemedText>
        </View>
        <Switch
          accessibilityLabel={label}
          value={value}
          onValueChange={onChange}
          trackColor={{ true: theme.tint, false: theme.backgroundSelected }}
          thumbColor={value ? theme.onTint : theme.textSecondary}
          ios_backgroundColor={theme.backgroundSelected}
        />
      </View>
      {children}
    </View>
  );
}

/** Earlier and later buttons around the time, 15 minutes a tap. */
function TimeStepper({ label, minutes, onChange }: { label: string; minutes: number; onChange: (m: number) => void }) {
  const theme = useTheme();
  const shift = (by: number) => onChange((minutes + by + 1440) % 1440);
  const button = (by: number, icon: 'minus' | 'plus') => (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${by < 0 ? 'Earlier' : 'Later'}, ${label}`}
      onPress={() => shift(by)}
      style={[styles.stepButton, { backgroundColor: theme.backgroundElement }]}>
      <Icon
        name={icon === 'minus' ? { ios: 'minus', android: 'remove' } : { ios: 'plus', android: 'add' }}
        size={16}
        color={theme.tint}
      />
    </PressableScale>
  );
  return (
    <View style={styles.stepper} accessibilityLabel={`${label}: ${formatMinutes(minutes)}`}>
      {button(-STEP_MINUTES, 'minus')}
      <ThemedText type="heading" style={styles.time}>
        {formatMinutes(minutes)}
      </ThemedText>
      {button(STEP_MINUTES, 'plus')}
    </View>
  );
}

/** Seven day chips, Sunday first. At least one day stays on. */
function DayPicker({ days, onChange }: { days: number[]; onChange: (days: number[]) => void }) {
  const theme = useTheme();
  return (
    <View style={styles.days}>
      {DAY_LETTERS.map((letter, day) => {
        const on = days.includes(day);
        return (
          <PressableScale
            key={day}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            accessibilityLabel={DAY_NAMES[day]}
            onPress={() => {
              const next = on ? days.filter((d) => d !== day) : [...days, day].sort();
              if (next.length > 0) onChange(next);
            }}
            style={[
              styles.day,
              {
                backgroundColor: on ? theme.tint : theme.backgroundElement,
                borderColor: on ? theme.tint : theme.border,
              },
            ]}>
            <ThemedText type="smallBold" style={{ color: on ? theme.onTint : theme.textSecondary }}>
              {letter}
            </ThemedText>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.four },
  reminder: { gap: Spacing.three },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  text: { flex: 1, gap: 2 },
  label: { fontSize: 16 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  stepButton: { width: 44, height: 40, borderRadius: Radius.control, alignItems: 'center', justifyContent: 'center' },
  time: { minWidth: 96, textAlign: 'center' },
  days: { flexDirection: 'row', gap: Spacing.one },
  day: {
    flex: 1,
    height: 40,
    borderRadius: Radius.control,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
