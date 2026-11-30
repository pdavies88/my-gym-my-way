import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { Screen, SectionHeader } from '@/components/screen';
import { Tag } from '@/components/tag';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTraining } from '@/context/training-context';
import { useTheme } from '@/hooks/use-theme';
import { CHALLENGES, dayIndex } from '@/lib/challenges';
import { nextProgramDay } from '@/lib/program';

/** Every plan to follow: the 4-week strength program and the day-count challenges. */
export default function PlansScreen() {
  const { program, challenge } = useTraining();
  const next = program ? nextProgramDay(program) : null;
  const [now, setNow] = useState(() => Date.now());
  useFocusEffect(useCallback(() => setNow(Date.now()), []));

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          Programs and challenges
        </ThemedText>
        <ThemedText type="title">Pick a plan</ThemedText>
        <ThemedText themeColor="textSecondary">
          Follow a strength program, take on a challenge, or both. Your logged sessions count toward each.
        </ThemedText>
      </View>

      <View style={styles.group}>
        <SectionHeader title="Strength program" />
        <PlanCard
          icon={{ ios: 'calendar', android: 'calendar_month' }}
          title="4-week program"
          detail="2 to 5 days a week, built from your equipment. The weights climb each week."
          status={program ? (next ? `Week ${next.week} of ${program.weeks}` : 'Complete') : undefined}
          onPress={() => router.push('/program')}
          index={0}
        />
      </View>

      <View style={styles.group}>
        <SectionHeader title="Challenges" />
        {CHALLENGES.map((c, i) => {
          const active = challenge?.challengeId === c.id;
          const day = active && challenge ? Math.min(c.days, dayIndex(challenge, now) + 1) : 0;
          return (
            <PlanCard
              key={c.id}
              icon={
                c.strict
                  ? { ios: 'flame.fill', android: 'local_fire_department' }
                  : { ios: 'leaf.fill', android: 'eco' }
              }
              title={c.name}
              detail={c.tagline}
              status={active ? `Day ${day} of ${c.days}` : undefined}
              onPress={() => router.push({ pathname: '/challenge/[id]', params: { id: c.id } })}
              index={i + 1}
            />
          );
        })}
        {challenge && (
          <ThemedText type="small" themeColor="textSecondary">
            One challenge runs at a time. Starting another one ends the current challenge.
          </ThemedText>
        )}
      </View>
    </Screen>
  );
}

function PlanCard({
  icon,
  title,
  detail,
  status,
  onPress,
  index,
}: {
  icon: IconName;
  title: string;
  detail: string;
  status?: string;
  onPress: () => void;
  index: number;
}) {
  const theme = useTheme();
  return (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(300)}>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${status ?? detail}`}
        onPress={onPress}
        style={[styles.card, { backgroundColor: theme.card, borderColor: status ? theme.tint : theme.border }]}>
        <Icon name={icon} size={24} color={theme.tint} />
        <View style={styles.flex}>
          <ThemedText type="heading">{title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {detail}
          </ThemedText>
          {status && (
            <View style={styles.tags}>
              <Tag label={status} tone="tint" />
            </View>
          )}
        </View>
        <Icon name={{ ios: 'chevron.right', android: 'chevron_right' }} size={16} color={theme.textSecondary} />
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.two },
  group: { gap: Spacing.two },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderRadius: Radius.card,
  },
  flex: { flex: 1, gap: Spacing.one },
  tags: { flexDirection: 'row', marginTop: Spacing.one },
});
