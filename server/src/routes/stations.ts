import { Router } from 'express';
import { getFirestore } from 'firebase-admin/firestore';
import type { NormalizedSchedule } from '../types/normalize-schedule';
import { getStations } from '../services/get-stations';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const db = getFirestore();
        const snapshot = await db.collection('ferrySchedules').get();
        const schedules = snapshot.docs.map((doc) => doc.data()) as NormalizedSchedule[];

        res.json(getStations(schedules));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch stations' });
    }
});

export default router;
