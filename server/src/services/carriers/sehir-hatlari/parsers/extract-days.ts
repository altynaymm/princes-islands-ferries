import type { Cheerio } from 'cheerio';
import type { Element } from 'domhandler';
import { readDayLabel } from '../../../schedule/run-days';
import readText from './read-text';

// If the day header can't be read, the trips would end up on every day; failing the line is safer.
const extractDays = (tbody: Cheerio<Element>): string => {
    const label = readText(tbody.find('.table-head').first());
    if (readDayLabel(label).length === 0) throw new Error(`Unknown days: "${label}"`);
    return label;
};

export default extractDays;
