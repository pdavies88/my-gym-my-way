import * as WebBrowser from 'expo-web-browser';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { PressableScale } from '@/components/pressable-scale';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { METHODS } from '@/lib/sources';

/** How the app's health and training guidance works, with links to the published sources. */
export default function SourcesScreen() {
  const theme = useTheme();

  return (
    <Screen tab={false}>
      <View style={styles.header}>
        <ThemedText type="eyebrow" themeColor="tint">
          Sources and safety
        </ThemedText>
        <ThemedText type="title">How the guidance works</ThemedText>
        <ThemedText themeColor="textSecondary">
          The training advice in this app follows published guidelines. Tap a source to read it. This is general
          fitness information for adults, not medical advice. Check with a doctor before you start a new exercise
          program.
        </ThemedText>
      </View>

      {METHODS.map((method) => (
        <Card key={method.topic} style={styles.card}>
          <ThemedText type="heading" accessibilityRole="header">
            {method.topic}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {method.summary}
          </ThemedText>
          <View>
            {method.sources.map((source) => (
              <PressableScale
                key={source.url}
                accessibilityRole="link"
                accessibilityLabel={`${source.title}, ${source.publisher}`}
                accessibilityHint="Opens the source in a browser"
                onPress={() =>
                  WebBrowser.openBrowserAsync(source.url, {
                    controlsColor: theme.tint,
                    toolbarColor: theme.background,
                    dismissButtonStyle: 'close',
                  }).catch(() => {})
                }
                style={styles.source}>
                <ThemedText type="smallBold" style={{ color: theme.tint }}>
                  {source.title} ↗
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {source.publisher}
                </ThemedText>
              </PressableScale>
            ))}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.two },
  card: { gap: Spacing.two },
  source: { minHeight: 44, justifyContent: 'center', paddingVertical: Spacing.one },
});
