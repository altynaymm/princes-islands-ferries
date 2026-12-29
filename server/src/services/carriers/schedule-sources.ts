import type { ScheduleSource } from '../../types/schedule-source';
import { maviMarmaraSources } from './mavi-marmara/source';
import { prensTurSource } from './prens-tur/source';
import { sehirHatlariSources } from './sehir-hatlari/source';

// Sources the Worker can read from Cloudflare. Şehir Hatları refuses requests from outside Turkey:
// the Raspberry Pi at home reads it and sends it to the Worker (server/src/scripts/push-sehir-hatlari.ts).
export const CLOUD_SOURCES: ScheduleSource[] = [...maviMarmaraSources, prensTurSource];

// All of them, for building the timetable by hand on a computer.
export const SCHEDULE_SOURCES: ScheduleSource[] = [...sehirHatlariSources, ...CLOUD_SOURCES];
