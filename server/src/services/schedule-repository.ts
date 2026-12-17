import { getFirestore, Timestamp, type DocumentData } from 'firebase-admin/firestore';
import type { NormalizedSchedule, StoredSchedule } from '../types/normalize-schedule';

const getCollection = () => getFirestore().collection('ferrySchedules');

const toStoredSchedule = ({ lastUpdated, ...schedule }: DocumentData): StoredSchedule => ({
    ...(schedule as NormalizedSchedule),
    updatedAt: (lastUpdated as Timestamp).toDate().toISOString(),
});

export const getSchedules = async (): Promise<StoredSchedule[]> => {
    const snapshot = await getCollection().get();
    return snapshot.docs.map((doc) => toStoredSchedule(doc.data()));
};

export const getSchedule = async (id: string): Promise<StoredSchedule | null> => {
    const doc = await getCollection().doc(id).get();
    const data = doc.data();
    return data ? toStoredSchedule(data) : null;
};

// Yalnızca verilen tarifeler yazılır; yenilenemeyenlerin eski kaydı ve tarihi olduğu gibi kalır.
export const saveSchedules = async (schedules: NormalizedSchedule[]): Promise<void> => {
    const batch = getFirestore().batch();
    const lastUpdated = Timestamp.now();

    schedules.forEach((schedule) => {
        const ref = getCollection().doc(`${schedule.provider}-${schedule.routeId}`);
        batch.set(ref, { ...schedule, lastUpdated });
    });

    await batch.commit();
};
