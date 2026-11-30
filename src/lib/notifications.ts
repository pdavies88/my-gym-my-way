import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import { REMINDER_PREFIX, type PlannedReminder } from './reminders';

const CHANNEL_ID = 'reminders';

// Show a reminder as a banner even when the app is open, quietly, with no badge.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

/**
 * Asks for permission to show reminders, only when the person turns one on. Resolves true when
 * reminders can be shown.
 */
export async function allowReminders(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    if (!current.canAskAgain) return false;
    const asked = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowBadge: false, allowSound: true },
    });
    return asked.granted;
  } catch {
    return false;
  }
}

/** The sync in progress. Each sync waits for the one before, so they never overlap. */
let syncing: Promise<void> = Promise.resolve();

/**
 * Replaces the app's scheduled reminders with `planned`. Leaves any other notification alone. Does
 * nothing without permission, so turning reminders off in iOS Settings simply stops them.
 */
export function syncReminders(planned: PlannedReminder[]): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  syncing = syncing
    .then(async () => {
      const scheduled = await Notifications.getAllScheduledNotificationsAsync();
      await Promise.all(
        scheduled
          .filter((n) => n.identifier.startsWith(REMINDER_PREFIX))
          .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
      );
      if (planned.length === 0) return;
      const permission = await Notifications.getPermissionsAsync();
      if (!permission.granted) return;
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
          name: 'Reminders and check-ins',
          importance: AndroidImportance.DEFAULT,
        });
      }
      for (const reminder of planned) {
        await Notifications.scheduleNotificationAsync({
          identifier: reminder.id,
          content: { title: reminder.title, body: reminder.body, data: { url: reminder.url } },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: reminder.at,
            channelId: CHANNEL_ID,
          },
        });
      }
    })
    .catch(() => undefined);
  return syncing;
}
