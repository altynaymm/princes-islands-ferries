import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';

const TIME = /\d{2}:\d{2}/;

const readCell = (text: string): string | null => (text === '-' ? null : text);

// Satırı sınıfından, saati etiketinden değil, yazdığı şeyden tanırız: site aynı tabloda kimi hücreyi
// <span> ile, kimini <span> olmadan yazıyor. Etikete bakınca saat atlanıyor, sefer yanlış iskelelere kayıyordu.
const extractScheduleRows = ($: CheerioAPI, tbody: Cheerio<Element>): (string | null)[][] =>
    tbody
        .find('tr')
        .toArray()
        .map((row) =>
            $(row)
                .find('td')
                .toArray()
                .map((cell) => $(cell).text().replace(/\s+/g, ' ').trim()),
        )
        .filter((cells) => cells.some((text) => TIME.test(text)))
        .map((cells) => cells.map(readCell));

export default extractScheduleRows;
