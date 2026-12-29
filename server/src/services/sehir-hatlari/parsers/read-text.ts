import type { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';

// The site breaks cell text across lines and indents it: "06:45\n\t\t*" reads as "06:45 *".
const readText = (element: Cheerio<AnyNode>): string => element.text().replace(/\s+/g, ' ').trim();

export default readText;
