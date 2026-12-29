import type { Cheerio, CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';
import readText from './read-text';

const TIME = /\d{2}:\d{2}/;

const readCell = (text: string): string | null => (text === '-' ? null : text);

// A row is recognised by what it contains, not by its class or tags: the site wraps some cells in
// <span> and leaves others bare. Reading only <span> skipped times and shifted trips to the wrong piers.
const extractScheduleRows = ($: CheerioAPI, tbody: Cheerio<Element>): (string | null)[][] =>
    tbody
        .find('tr')
        .toArray()
        .map((row) =>
            $(row)
                .find('td')
                .toArray()
                .map((cell) => readText($(cell))),
        )
        .filter((cells) => cells.some((text) => TIME.test(text)))
        .map((cells) => cells.map(readCell));

export default extractScheduleRows;
