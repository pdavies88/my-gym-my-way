import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { EFFORT_COLORS, EffortStrip } from '@/components/effort';
import { Screen, SectionHeader } from '@/components/screen';
import { SessionVideos } from '@/components/session-videos';
import { Tag } from '@/components/tag';
import { ThemedText } from '@/components/themed-text';
import { SourcesLink } from '@/components/sources-link';
import { Spacing } from '@/constants/theme';
import { useSettings } from '@/context/settings-context';
import { useAppleHealth } from '@/hooks/use-apple-health';
import {
  canDoCardio,
  EFFORT_GUIDE,
  EFFORT_LABELS,
  formatCountdown,
  getCardioSession,
  sessionExerciseIds,
  totalSeconds,
  type Effort,
} from '@/lib/cardio';
import { equipmentName } from '@/lib/equipment';

export default function CardioOverviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { owned, updateSettings } = useSettings();
  const health = useAppleHealth();
  const session = getCardioSession(id);

  if (!session) {
    return (
      <Screen tab={false}>
        <ThemedText themeColor="textSecondary">Session not found.</ThemedText>
      </Screen>
    );
  }

  const minutes = Math.round(totalSeconds(session) / 60);
  const available = canDoCardio(session, owned);
  const exerciseIds = sessionExerciseIds(session);
  const efforts = (['easy', 'moderate', 'hard', 'max', 'rest', 'mobility', 'stretch'] as const).filter((effort) =>
    session.steps.some((s) => s.effort === effort || (effort === 'easy' && s.effort === 'warmup')),
  );

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          {session.category === 'stretch'
            ? 'Stretch and cool-down'
            : session.category === 'mobility'
              ? 'Mobility'
              : session.category === 'bootcamp'
                ? 'Bootcamp'
                : session.category === 'quiet'
                  ? 'Quiet full body'
                  : 'Guided cardio'}
        </ThemedText>
        <ThemedText type="title">{session.name}</ThemedText>
        <ThemedText themeColor="textSecondary">{session.summary}</ThemedText>
        <View style={styles.tags}>
          <Tag label={`${minutes} min`} tone="tint" />
          <Tag label={session.level} />
          {session.needs.length === 0 ? (
            <Tag label="No equipment" />
          ) : (
            session.needs.map((item) => <Tag key={item} label={equipmentName(item)} />)
          )}
        </View>
      </View>

      <EffortStrip segments={session.steps} />

      <Button
        title="Start session"
        icon={{ ios: 'play.fill', android: 'play_arrow' }}
        onPress={() =>
          router.push({
            pathname: '/cardio-player/[id]',
            params: { id: session.id },
          })
        }
      />
      {!available && (
        <ThemedText type="small" themeColor="accent">
          This session uses equipment you haven’t selected. You can still start it.
        </ThemedText>
      )}

      {health.available && health.lockScreen && !health.asked && (
        <Card accent>
          <ThemedText type="smallBold">Keep going with your phone locked</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Turn on Apple Health and the timer and voice keep running on the Lock Screen. Finished sessions are saved to
            Health as workouts. You can change this any time in Me.
          </ThemedText>
          <View style={styles.healthButtons}>
            <Button title="Continue" compact style={styles.flex} onPress={() => void health.setEnabled(true)} />
            <Button
              title="Not now"
              compact
              variant="ghost"
              style={styles.flex}
              onPress={() => updateSettings({ appleHealth: false })}
            />
          </View>
        </Card>
      )}

      {exerciseIds.length > 0 && (
        <Animated.View entering={FadeInDown.delay(60).duration(300)} style={styles.group}>
          <SectionHeader title={exerciseIds.length === 1 ? 'How-to video' : `How-to videos · ${exerciseIds.length}`} />
          {exerciseIds.length > 1 && (
            <ThemedText type="small" themeColor="textSecondary">
              Tap any move to watch how it’s done before you start.
            </ThemedText>
          )}
          <SessionVideos exerciseIds={exerciseIds} />
        </Animated.View>
      )}

      <View style={styles.group}>
        <SectionHeader title="How hard is hard?" />
        <Card>
          {efforts.map((effort) => (
            <View key={effort} style={styles.guideRow}>
              <View style={[styles.dot, { backgroundColor: EFFORT_COLORS[effort] }]} />
              <ThemedText type="smallBold" style={styles.guideLabel}>
                {EFFORT_LABELS[effort]}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.flex}>
                {EFFORT_GUIDE[effort as Exclude<Effort, 'warmup'>]}
              </ThemedText>
            </View>
          ))}
          <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
            Heart rates are a percent of your max, which is roughly 220 minus your age. If you take medicine that
            affects your heart rate, go by feel instead. This is general fitness guidance, not medical advice. Stop if
            you feel chest pain or pressure, dizziness, or shortness of breath that’s unusual for you.
          </ThemedText>
          <SourcesLink label="How effort and heart rate are worked out" />
        </Card>
      </View>

      <View style={styles.group}>
        <SectionHeader title={`Steps · ${session.steps.length}`} />
        <Card>
          {session.steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={[styles.bar, { backgroundColor: EFFORT_COLORS[step.effort] }]} />
              <ThemedText type="small" style={styles.flex} numberOfLines={1}>
                {step.label}
              </ThemedText>
              <ThemedText type="mono" themeColor="textSecondary">
                {formatCountdown(step.seconds)}
              </ThemedText>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.two },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  group: { gap: Spacing.three },
  guideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: 2,
  },
  guideLabel: { width: 76 },
  dot: { width: 10, height: 10, borderRadius: 2 },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: 3,
  },
  bar: { width: 4, height: 18, borderRadius: 1 },
  flex: { flex: 1 },
  healthButtons: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.one },
  note: { marginTop: Spacing.two, fontSize: 12, lineHeight: 17 },
});
