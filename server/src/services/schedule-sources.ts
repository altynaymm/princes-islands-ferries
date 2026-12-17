import type { ScheduleSource } from '../types/schedule-source';
import { maviMarmaraSources } from './mavi-marmara/source';
import { prensTurSource } from './prens-tur/source';
import { sehirHatlariSources } from './sehir-hatlari/source';

export const SCHEDULE_SOURCES: ScheduleSource[] = [
    ...sehirHatlariSources,
    ...maviMarmaraSources,
    prensTurSource,
];
