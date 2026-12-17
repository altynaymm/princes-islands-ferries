// Google Vision yalnızca gerektiğinde yüklenir: paket ya da anahtar yoksa diğer tarifeler etkilenmez.
export const readWithOcr = async (image: Buffer): Promise<string[]> => {
    const vision = await import('@google-cloud/vision');
    const client = new vision.ImageAnnotatorClient();
    const [result] = await client.textDetection({ image: { content: image } });

    return (result.textAnnotations?.[0]?.description ?? '').split('\n');
};
