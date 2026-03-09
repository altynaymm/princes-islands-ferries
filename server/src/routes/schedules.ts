// server/src/routes/schedules.ts
import { Router } from 'express';
import { getFirestore } from 'firebase-admin/firestore';
import { NormalizedSchedule } from '../types/normalize-schedule';
import ferryScheduleService from '../services/ferry-schedule-service';
import parseSehirHatlariSchedule from '../services/sehir-hatlari/parsers/parse-schedule';
import { FERRY_ROUTES } from '../services/sehir-hatlari/config/routes-config';
import { MAVI_MARMARA_ROUTES } from '../services/mavi-marmara/config/routes-config';
import parseMaviMarmaraSchedule from '../services/mavi-marmara/parsers/parse-schedule';
import { normalizeMaviMarmara } from '../services/mavi-marmara/services/normalize';
import { normalizeSehirHatlari } from '../services/sehir-hatlari/services/normalize';
import { normalizeTextFromImage } from '../services/prens-tur';
import uploadScheduleToFirestore from '../services/upload-to-firestore';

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
       
        const result = await ferryScheduleService(parseSehirHatlariSchedule, FERRY_ROUTES);
        const sehirHatlari = result.success.map(item =>
            normalizeSehirHatlari({ routeId: item.routeId, parsed: item.schedule })
        );

        const rawMaviMarmara = await ferryScheduleService(parseMaviMarmaraSchedule, MAVI_MARMARA_ROUTES);
        const maviMarmara = rawMaviMarmara.success.map(item =>
            normalizeMaviMarmara({ routeId: item.routeId, parsed: item.schedule })
        );

        const prensTur = await normalizeTextFromImage() as NormalizedSchedule[];
        const schedules = [...sehirHatlari, ...maviMarmara, ...prensTur];

        await uploadScheduleToFirestore(schedules);

        res.json({ success: true, count: schedules.length });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to refresh schedules' });
    }
});

export default router;