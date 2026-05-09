import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const WEEKLY_TAG = 'weekly-suggestion';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationSetup(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('weekly', {
      name: 'Weekly call reminder',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#0f5132',
    });
  }
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

// Schedule a weekly notification on Friday at 09:00 local time. expo-notifications
// uses 1=Sunday … 7=Saturday for weekday triggers, so Friday = 6.
export async function scheduleWeeklyReminder(
  title: string,
  body: string,
): Promise<void> {
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of existing) {
    if (n.content.data?.tag === WEEKLY_TAG) {
      await Notifications.cancelScheduledNotificationAsync(n.identifier);
    }
  }
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data: { tag: WEEKLY_TAG },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: 6,
      hour: 9,
      minute: 0,
    },
  });
}

export async function cancelWeeklyReminder(): Promise<void> {
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  for (const n of existing) {
    if (n.content.data?.tag === WEEKLY_TAG) {
      await Notifications.cancelScheduledNotificationAsync(n.identifier);
    }
  }
}
