// Yayındaki uygulamadan okur. Adres iş akışının SITE_URL değişkeninden gelir.
export const fetchSiteJson = async <T>(file: string): Promise<T> => {
    const url = new URL(file, process.env.SITE_URL);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} ${response.status} döndürdü`);
    return (await response.json()) as T;
};
