import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';
import readText from './read-text';

// Read the cell text directly: some headers are written without <span><strong>.
const extractStationNames = ($: CheerioAPI, tbody: Cheerio<Element>): string[] =>
    tbody
        .find('.table-head-text th')
        .toArray()
        .map((cell) => readText($(cell)));

export default extractStationNames;
