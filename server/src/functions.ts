import * as admin from 'firebase-admin';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { refreshSchedules } from './services/refresh-schedules';

if (!admin.apps.length) {
    admin.initializeApp();
}

export const scheduledRefresh = onSchedule('every 24 hours', async () => {
    const schedules = await refreshSchedules();
    console.log(`Scheduled refresh: updated ${schedules.length} route schedules`);
});
