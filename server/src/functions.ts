import * as admin from 'firebase-admin';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { refreshSchedules } from './services/refresh-schedules';

if (!admin.apps.length) {
    admin.initializeApp();
}

export const scheduledRefresh = onSchedule('every 24 hours', async () => {
    const { updated, failed } = await refreshSchedules();
    console.log(`Scheduled refresh: ${updated} schedules updated`);
    failed.forEach(({ id, error }) => console.error(`Scheduled refresh: ${id} failed: ${error}`));
});
