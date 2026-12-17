import { Router } from 'express';
import { getSchedules } from '../services/schedule-repository';
import { buildTimetable } from '../services/timetable';

const router = Router();

// Uygulama bütün tarifeyi bir kez indirir ve aramayı telefonda yapar.
router.get('/', async (_req, res) => {
    try {
        res.json(buildTimetable(await getSchedules()));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch timetable' });
    }
});

export default router;
