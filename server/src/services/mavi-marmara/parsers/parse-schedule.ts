import * as cheerio from 'cheerio';
import parseHtml from './parse-html';

const parseMaviMarmaraPage = (html: string) => {
    const $ = cheerio.load(html);

    const destination = $('h1').first().text().trim();
    if (!destination) throw new Error('Destination not found');

    return { destination, tables: parseHtml($) };
};

export default parseMaviMarmaraPage;
