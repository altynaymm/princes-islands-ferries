import type { Cheerio } from 'cheerio';
import type { Element } from 'domhandler';

const KNOWN_DAYS = /her gün|hafta içi|hafta sonu|cumartesi|pazar/;

// Gün başlığı okunamazsa seferler yanlışlıkla her güne yazılır; hattı hatalı saymak daha güvenli.
const extractDays = (tbody: Cheerio<Element>): string => {
    const days = tbody.find('.table-head').first().text().replace(/\s+/g, ' ').trim();
    if (!KNOWN_DAYS.test(days.toLocaleLowerCase('tr'))) throw new Error(`Unknown days: "${days}"`);
    return days;
};

export default extractDays;
