const TIMEOUT_MS = 20_000;

const request = async (url: string): Promise<Response> => {
    const response = await fetch(url, {
        headers: { 'accept-language': 'tr', 'user-agent': 'princes-islands-ferries' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`${url} responded with ${response.status}`);
    return response;
};

export const fetchPage = async (url: string): Promise<string> => (await request(url)).text();

export const fetchFile = async (url: string): Promise<Buffer> =>
    Buffer.from(await (await request(url)).arrayBuffer());
