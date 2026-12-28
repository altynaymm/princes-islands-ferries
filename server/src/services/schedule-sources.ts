import type { ScheduleSource } from '../types/schedule-source';
import { maviMarmaraSources } from './mavi-marmara/source';
import { prensTurSource } from './prens-tur/source';
import { sehirHatlariSources } from './sehir-hatlari/source';

// Worker'ın Cloudflare'den okuyabildikleri. Şehir Hatları yurt dışından gelen istekleri reddediyor:
// onu evdeki Raspberry Pi okuyup Worker'a gönderir (server/src/scripts/push-sehir-hatlari.ts).
export const CLOUD_SOURCES: ScheduleSource[] = [...maviMarmaraSources, prensTurSource];

// Bilgisayarda elle tarife üretirken hepsi.
export const SCHEDULE_SOURCES: ScheduleSource[] = [...sehirHatlariSources, ...CLOUD_SOURCES];
