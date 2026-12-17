import { Router } from 'express';
import { getStations } from '../services/get-stations';
import { getSchedules } from '../services/schedule-repository';

const router = Router();

router.get('/', async (_req, res) => {
    try {
        res.json(getStations(await getSchedules()));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch stations' });
    }
});

export default router;
