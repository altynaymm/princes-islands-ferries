// Reads from the live app. The address comes from the workflow's SITE_URL variable.
export const fetchSiteJson = async <T>(file: string): Promise<T> => {
    const url = new URL(file, process.env.SITE_URL);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} responded with ${response.status}`);
    return (await response.json()) as T;
};
