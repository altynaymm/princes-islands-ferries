const TIMEOUT_MS = 20_000;

// Site isteği reddetti ya da hata verdi: sayfa bozuk değil, ulaşılamadı.
export class HttpError extends Error {
  constructor(readonly url: string, readonly status: number) {
    super(`${url} responded with ${status}`);
    this.name = 'HttpError';
  }
}

const request = async (url: string): Promise<Response> => {
    const response = await fetch(url, {
        headers: { 'accept-language': 'tr', 'user-agent': 'princes-islands-ferries' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new HttpError(url, response.status);
    return response;
};

export const fetchPage = async (url: string): Promise<string> => (await request(url)).text();

export const fetchFile = async (url: string): Promise<ArrayBuffer> => (await request(url)).arrayBuffer();
