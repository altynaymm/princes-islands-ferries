import fetchHtml from "./api"
import * as cheerio from 'cheerio'
import parseHtml from "./parse-html";

const parseMaviFerriesSchedule = async (url: string) => {

    const html = await fetchHtml(url)
    const $ = cheerio.load(html);

    const destination = $('body').find('h2.elementor-heading-title.elementor-size-default').eq(2).text().trim();
    if (!destination) {
        throw new Error("Destination not found, check tables");
    }

    const tables = parseHtml($);
    return {
    destination,
    tables
  };
}

export default parseMaviFerriesSchedule


