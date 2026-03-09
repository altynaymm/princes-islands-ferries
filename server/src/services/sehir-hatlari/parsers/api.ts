import fs from 'fs';
import path from 'path';

const CACHE_DIR = path.join(__dirname, '../cache');
const ASP_NET_ID = 'ae0ueiq3tw4l1ov52q4i3djk';
const CF_CLEARANCE = 'VVQUblFoKo4HqFApGCE74.yHBYzTbAuHRNqNxd3qLWE-1772190620-1.2.1.1-bNrq.0uf2g95NhSA9lTgh8xZ3xx4okEkDAoslXMbMwAYyeEJXBJwTF3KuxvQPlwW1kDs8dSFBGrWYIqB8V736m4G.YlpssGA0MZ5KxEcZV5PYUakxJ29h4x06EmFoFBNBHiJRAhRATyRYLL3g8HycqsKYbBw.xqDn4RZWMfe4elgPawsrddElWp1i2JsY15zP_QbQfae8xFHnGxQ.3EQfscbkLHrpDepoX75TgRGrYWKswe8hxhwbYW.0VBYZjt2'


const fetchHtml = async (url: string) => {

  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true })
  }

  const cacheFile = path.join(CACHE_DIR, `${url.replace(/\//g, '_')}.html`);

  if (fs.existsSync(cacheFile)) {
    return fs.readFileSync(cacheFile, 'utf-8');
  }

  const response = await fetch(
    `https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari/${url}`,
    {
      headers: {
        "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
        "accept-language": "ru,tr;q=0.9,tr-TR;q=0.8,en-US;q=0.7,en;q=0.6",
        "cache-control": "no-cache",
        "pragma": "no-cache",
        "priority": "u=0, i",
        "sec-ch-ua": '"Not(A:Brand";v="8", "Chromium";v="144", "Google Chrome";v="144"',
        "sec-ch-ua-mobile": "?1",
        "sec-ch-ua-platform": '"Android"',
        "sec-fetch-dest": "document",
        "sec-fetch-mode": "navigate",
        "sec-fetch-site": "same-origin",
        "upgrade-insecure-requests": "1",
        "user-agent": "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Mobile Safari/537.36",
        "cookie": `ASP.NET_SessionId=${ASP_NET_ID}; _ga=GA1.1.1950157164.1771489502; _ga_P7Y7XFVNGS=GS2.1.s1772104456$o6$g1$t1772105050$j60$l0$h0; cf_clearance=${CF_CLEARANCE}`,
      }
    }
  );

  const html = await response.text();

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  fs.writeFileSync(cacheFile, html);

  return html;
};

export default fetchHtml;