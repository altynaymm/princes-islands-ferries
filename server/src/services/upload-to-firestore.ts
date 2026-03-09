

import { getFirestore } from "firebase-admin/firestore";
import * as admin from 'firebase-admin';
import { NormalizedSchedule } from "../types/normalize-schedule";


const uploadScheduleToFirestore = async (schedules: NormalizedSchedule[]) => {

    const db = getFirestore();
    try {
        const batch = db.batch();
        schedules.forEach(item => {
            const docRef = db.collection('ferrySchedules').doc(`${item.provider}-${item.routeId}`);
            batch.set(docRef, {
                ...item,
                lastUpdated: admin.firestore.Timestamp.now()
            }, { merge: true })

        });

        await batch.commit();

    } catch (error) {
        console.error('Error while tried to refresh database', error)
    }
}

export default uploadScheduleToFirestore;