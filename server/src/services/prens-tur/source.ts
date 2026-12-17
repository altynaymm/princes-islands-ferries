import { createHash } from 'node:crypto';
import * as cheerio from 'cheerio';
import type { ScheduleSource } from '../../types/schedule-source';
import { fetchFile, fetchPage } from '../http/fetch-page';
import { assertCompleteTrips, parsePrensTurLines } from './parse-lines';
import { readWithOcr } from './read-with-ocr';
import { TRANSCRIPTS } from './transcripts';

const PAGE_URL = 'https://www.prenstur.net/index3e95.html?option=com_content&view=article&id=75&Itemid=477';

export const findImageUrl = (html: string): string => {
    const src = cheerio.load(html)('.content p img').attr('src');
    if (!src) throw new Error('Schedule image not found');
    return new URL(src, PAGE_URL).href;
};

const readLines = async (image: Buffer): Promise<string[]> => {
    const sha256 = createHash('sha256').update(image).digest('hex');
    const transcript = TRANSCRIPTS.find((item) => item.sha256 === sha256);
    if (transcript) return transcript.lines;

    try {
        return await readWithOcr(image);
    } catch (error) {
        throw new Error('Tarife görseli değişmiş. Saatleri prens-tur/transcripts.ts dosyasına ekle.', { cause: error });
    }
};

export const prensTurSource: ScheduleSource = {
    id: 'prens-tur',
    load: async () => {
        const image = await fetchFile(findImageUrl(await fetchPage(PAGE_URL)));
        const schedules = parsePrensTurLines(await readLines(image));
        assertCompleteTrips(schedules);
        return schedules;
    },
};
