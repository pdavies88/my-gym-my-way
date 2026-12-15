import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { PressableScale } from '@/components/pressable-scale';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

/** Opens the cited sources behind the app's health and training guidance (App Store guideline 1.4.1). */
export function SourcesLink({ label = 'Sources and safety' }: { label?: string }) {
  const theme = useTheme();
  return (
    <PressableScale accessibilityRole="link" onPress={() => router.push('/sources')} style={styles.link}>
      <ThemedText type="smallBold" style={{ color: theme.tint }}>
        {label} →
      </ThemedText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
});
