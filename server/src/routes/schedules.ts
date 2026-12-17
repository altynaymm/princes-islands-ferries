// server/src/routes/schedules.ts
import { Router } from 'express';
import { getFirestore } from 'firebase-admin/firestore';
import { NormalizedSchedule } from '../types/normalize-schedule';
import { findTrips } from '../services/trip-search';
import { buildTripTable } from '../services/trip-table';
import { refreshSchedules } from '../services/refresh-schedules';

const router = Router();


router.get('/', async (req, res) => {
    try {
        const db = getFirestore();
        const snapshot = await db.collection('ferrySchedules').get();
        const schedules = snapshot.docs.map(doc => doc.data());
        res.json(schedules);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch schedules' });
    }
});

router.get('/search', async (req, res) => {
    try {
        const { from, to } = req.query;

        if (typeof from !== 'string' || typeof to !== 'string' || !from || !to) {
            res.status(400).json({ error: 'Query params "from" and "to" are required' });
            return;
        }

        const db = getFirestore();
        const snapshot = await db.collection('ferrySchedules').get();
        const schedules = snapshot.docs.map(doc => doc.data()) as NormalizedSchedule[];

        const trips = findTrips(schedules, from, to);
        const table = buildTripTable(trips, from, to);

        res.json(table);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to search schedules' });
    }
});

router.get('/:routeId', async (req, res) => {
    try {
        const db = getFirestore();
        const doc = await db.collection('ferrySchedules').doc(req.params.routeId).get();
        if (!doc.exists) {
            res.status(404).json({ error: 'Route not found' });
            return;
        }
        res.json(doc.data());
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch schedule' });
    }
});

router.post('/refresh', async (req, res) => {
    try {
        const schedules = await refreshSchedules();
        res.json({ success: true, count: schedules.length });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to refresh schedules' });
    }
});

export default router;