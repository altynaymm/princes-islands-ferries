import { Router } from 'express';
import { refreshSchedules } from '../services/refresh-schedules';
import { getSchedule, getSchedules } from '../services/schedule-repository';
import { searchTrips } from '../services/search-trips';

const router = Router();

router.get('/', async (_req, res) => {
    try {
        res.json(await getSchedules());
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch schedules' });
    }
});

router.get('/search', async (req, res) => {
    const { from, to } = req.query;

    if (typeof from !== 'string' || typeof to !== 'string' || !from || !to) {
        res.status(400).json({ error: 'Query params "from" and "to" are required' });
        return;
    }

    try {
        res.json(searchTrips(await getSchedules(), from, to));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to search schedules' });
    }
});

router.get('/:routeId', async (req, res) => {
    try {
        const schedule = await getSchedule(req.params.routeId);
        if (!schedule) {
            res.status(404).json({ error: 'Route not found' });
            return;
        }
        res.json(schedule);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch schedule' });
    }
});

router.post('/refresh', async (_req, res) => {
    try {
        const report = await refreshSchedules();
        res.status(report.updated > 0 ? 200 : 502).json(report);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to save schedules' });
    }
});

export default router;
