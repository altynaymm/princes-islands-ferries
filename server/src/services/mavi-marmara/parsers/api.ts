
import fs from 'fs';
import path from 'path';

const CACHE_DIR = path.join(__dirname, '../cache');


const fetchHtml = async (url: string) => {

    if (!fs.existsSync(CACHE_DIR)) {
        fs.mkdirSync(CACHE_DIR, { recursive: true })
    }

    const cacheFile = path.join(CACHE_DIR, `${url.replace(/\//g, '_')}.html`);

    if (fs.existsSync(cacheFile)) {
        return fs.readFileSync(cacheFile, 'utf-8');
    }

    const response = await fetch(`https://mavimarmara.net/tarifeler/${url}`);
    if (!response.ok) {
        throw new Error(`Responce status: ${response.status} `);
    }

    const html = await response.text();

    fs.writeFileSync(cacheFile, html);

    return html;
}

export default fetchHtml;