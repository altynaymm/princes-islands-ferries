import * as cheerio from 'cheerio';
import * as vision from '@google-cloud/vision';
import fs from 'fs';
import path from 'path';


const CACHE_DIR = path.join(__dirname, '../cache');
const HTML_CACHE = path.join(CACHE_DIR, 'prenstur.html');
const IMAGE_URL_CACHE = path.join(CACHE_DIR, 'prenstur_image_url.txt');
const LINES_CACHE = path.join(CACHE_DIR, 'prenstur_lines.json');

const ensureCacheDir = () => {
    if (!fs.existsSync(CACHE_DIR)) {
        fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
};

const fetchHtml = async () => {
    ensureCacheDir();

    if (fs.existsSync(HTML_CACHE)) {
        return fs.readFileSync(HTML_CACHE, 'utf-8');
    }

    const data = await fetch('https://www.prenstur.net/index3e95.html?option=com_content&view=article&id=75&Itemid=477');
    if (!data.ok) throw new Error(`Response status: ${data.status}`);

    const html = await data.text();
    fs.writeFileSync(HTML_CACHE, html);
    return html;
};

export const parseHtml = async () => {
    ensureCacheDir();

    if (fs.existsSync(IMAGE_URL_CACHE)) {
        return fs.readFileSync(IMAGE_URL_CACHE, 'utf-8');
    }

    const html = await fetchHtml();
    const $ = cheerio.load(html);

    const src = $('.content p img').attr('src');
    if (!src) return null;

    const url = new URL(src, 'https://www.prenstur.net/').href;
    fs.writeFileSync(IMAGE_URL_CACHE, url);
    return url;
};

const getLines = async (imgURL: string): Promise<string[]> => {
    console.log("imgURL:", imgURL);
    ensureCacheDir();

    if (fs.existsSync(LINES_CACHE)) {
        return JSON.parse(fs.readFileSync(LINES_CACHE, 'utf-8'));
    }

    const client = new vision.ImageAnnotatorClient();
    const [result] = await client.textDetection({
        image: { source: { imageUri: imgURL } }
    });
     console.log("textAnnotations:", result.textAnnotations);

    const text = result.textAnnotations?.[0]?.description ?? "";
    const lines = text.split("\n");

    fs.writeFileSync(LINES_CACHE, JSON.stringify(lines));
    return lines;
};

export const readTextFromImage = async () => {
    const imgURL = await parseHtml();
    if (!imgURL) throw new Error('Image URL not found');

    const lines = await getLines(imgURL);

    return lines;
};

const extractSchedule = (kalkis: string[] = [], stations: string[]) => {
    const kartalSchedule = kalkis.filter(e => /\d{2}:\d{2}/.test(e));

    const stops = kartalSchedule.map(e => e.split(' '));

    const schedule = stops.map(e => e.map((time, index) => ({
        station: stations[index],
        time
    })));

    const result = schedule.map(e => ({
        isSpecial: e[0].time.includes("*"),
        stops: e
    }));

    return {
        provider: 'prens-tur',
        routeId: `${stations[0]}-${stations[2]}`.toLowerCase(),
        days: [{
            type: 'everyday',
            trips: result
        }]
    };
};

export const normalizeTextFromImage = async () => {
    const lines = await readTextFromImage();

      console.log("lines:", lines); 

    const kartalKalkisIndex = lines.indexOf("KARTAL'dan Kalkış");
    const adalarKalkisIndex = lines.indexOf("ADALAR'dan Kalkış");

    const kartalKalkis = lines.slice(kartalKalkisIndex, adalarKalkisIndex);
    const adalarKalkis = lines.slice(adalarKalkisIndex);

    const kartalSchedule = extractSchedule(kartalKalkis, ['Kartal', 'Büyükada', 'Heybeliada']);
    const adalarSchedule = extractSchedule(adalarKalkis, ['Heybeliada', 'Büyükada', 'Kartal']);

    return [kartalSchedule, adalarSchedule];
};


