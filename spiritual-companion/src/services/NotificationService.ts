import { LocalNotifications } from '@capacitor/local-notifications';

export class NotificationService {
  private static CHANNEL_ID = 'adhan-notifications';

  static async requestPermissions() {
    const { display } = await LocalNotifications.checkPermissions();
    if (display !== 'granted') {
      const { display: newStatus } = await LocalNotifications.requestPermissions();
      return newStatus === 'granted';
    }
    return true;
  }

  static async createChannel() {
    await LocalNotifications.createChannel({
      id: NotificationService.CHANNEL_ID,
      name: 'Adhan Notifications',
      description: 'Notifications for prayer times with Adhan sound',
      importance: 5, // High importance
      sound: 'adhan.mp3', // Note: Android looks in res/raw, iOS looks in app bundle
      visibility: 1,
      vibration: true,
    });
  }

  static async scheduleAdhan(prayerName: string, time: string, offsetMinutes: number = 10) {
    const now = new Date();
    const [hours, minutes] = time.split(':').map(Number);
    
    let scheduleDate = new Date();
    scheduleDate.setHours(hours, minutes, 0, 0);
    scheduleDate.setMinutes(scheduleDate.getMinutes() - offsetMinutes);

    // If the time has already passed today, schedule for tomorrow
    if (scheduleDate.getTime() <= now.getTime()) {
      scheduleDate.setDate(scheduleDate.getDate() + 1);
    }

    await LocalNotifications.schedule({
      notifications: [
        {
          title: 'Adhan Al-Salat',
          body: `It is almost time for ${prayerName} prayer.`,
          id: this.getNotificationId(prayerName),
          schedule: { at: scheduleDate },
          sound: 'adhan.mp3',
          channelId: this.CHANNEL_ID,
          smallIcon: 'ic_launcher',
          actionTypeId: '',
          extra: null,
        },
      ],
    });
    
    console.log(`Scheduled ${prayerName} for ${scheduleDate.toLocaleString()}`);
  }

  static async cancelAll() {
    const pending = await LocalNotifications.getPending();
    if (pending.notifications.length > 0) {
      await LocalNotifications.cancel(pending);
    }
  }

  private static getNotificationId(prayerName: string): number {
    const ids: Record<string, number> = {
      'Fajr': 1,
      'Dhuhr': 2,
      'Asr': 3,
      'Maghrib': 4,
      'Isha': 5
    };
    return ids[prayerName] || 0;
  }
}
