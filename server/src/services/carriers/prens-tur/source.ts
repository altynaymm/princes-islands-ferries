import * as cheerio from 'cheerio';
import type { ScheduleSource } from '../../../types/schedule-source';
import { fetchFile, fetchPage } from '../../http/fetch-page';
import { parsePrensTurLines } from './parse-lines';
import { TRANSCRIPTS, type Transcript } from './transcripts';

const PAGE_URL = 'https://www.prenstur.net/index3e95.html?option=com_content&view=article&id=75&Itemid=477';

export const findImageUrl = (html: string): string => {
    const src = cheerio.load(html)('.content p img').attr('src');
    if (!src) throw new Error('Schedule image not found');
    return new URL(src, PAGE_URL).href;
};

const getSha256 = async (file: ArrayBuffer): Promise<string> => {
    const digest = await crypto.subtle.digest('SHA-256', file);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
};

const findTranscript = async (image: ArrayBuffer): Promise<Transcript> => {
    const sha256 = await getSha256(image);
    const transcript = TRANSCRIPTS.find((item) => item.sha256 === sha256);
    if (!transcript) throw new Error(`Tarife görseli değişmiş (${sha256}). Saatleri prens-tur/transcripts.ts dosyasına ekle.`);
    return transcript;
};

export const prensTurSource: ScheduleSource = {
    id: 'prens-tur',
    load: async () => {
        const image = await fetchFile(findImageUrl(await fetchPage(PAGE_URL)));
        return parsePrensTurLines(await findTranscript(image));
    },
};
