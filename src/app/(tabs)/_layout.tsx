import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/theme';

const colors = Colors.dark;

export default function TabLayout() {
  return (
    <NativeTabs
      // On iOS 18 and earlier the native tab bar turns transparent at the end of a scroll, and on
      // screens that don't scroll, so the icons float over the content. Keep the background on.
      // iOS 26 and later draws the bar with Liquid Glass and ignores this.
      disableTransparentOnScrollEdge
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundSelected}
      tintColor={colors.tint}
      labelStyle={{ selected: { color: colors.tint } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Train</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'bolt', selected: 'bolt.fill' }} md="bolt" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cardio">
        <NativeTabs.Trigger.Label>Cardio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'flame', selected: 'flame.fill' }} md="local_fire_department" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="recover">
        <NativeTabs.Trigger.Label>Recover</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="figure.flexibility" md="self_improvement" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="history">
        <NativeTabs.Trigger.Label>History</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="me">
        <NativeTabs.Trigger.Label>Me</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
