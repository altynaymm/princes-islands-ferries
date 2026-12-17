import { Cheerio, CheerioAPI } from "cheerio";
import type { Element } from 'domhandler';

// Hücrenin metnini doğrudan okuruz: site bazı başlıkları <span><strong> olmadan yazıyor.
const extractStationNames = ($: CheerioAPI, tbody: Cheerio<Element>): string[] =>
    tbody
        .find('.table-head-text th')
        .map((_, cell) => $(cell).text().trim())
        .get();

export default extractStationNames;
