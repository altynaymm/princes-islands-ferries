import * as admin from 'firebase-admin';
import express from 'express';
import cors from 'cors';
import schedulesRouter from './routes/schedules';
import timetableRouter from './routes/timetable';
const serviceAccount = require('../service-account-key.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/schedules', schedulesRouter);
app.use('/api/timetable', timetableRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


