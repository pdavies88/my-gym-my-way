import * as Notifications from 'expo-notifications';
import { router, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { useSettings } from '@/context/settings-context';
import { useTraining } from '@/context/training-context';
import { syncReminders } from '@/lib/notifications';
import { planReminders } from '@/lib/reminders';

/**
 * Keeps scheduled reminders in step with the person's settings, program, challenge and history,
 * and opens the right screen when a reminder is tapped. Renders nothing.
 */
export function ReminderSync() {
  const { settings } = useSettings();
  const { sessions, program, challenge } = useTraining();
  // Bumps when the app comes back to the front, so the two-week plan rolls forward.
  const [opened, setOpened] = useState(0);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setOpened((n) => n + 1);
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    void syncReminders(planReminders({ reminders: settings.reminders, sessions, program, challenge, now: Date.now() }));
  }, [settings.reminders, sessions, program, challenge, opened]);

  // Each reminder carries the screen it's about. Open it once per tap.
  const response = Notifications.useLastNotificationResponse();
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (!response) return;
    const id = `${response.notification.request.identifier}-${response.notification.date}`;
    if (handled.current === id) return;
    handled.current = id;
    const url = response.notification.request.content.data?.url;
    if (typeof url === 'string' && url.startsWith('/')) router.push(url as Href);
  }, [response]);

  return null;
}
