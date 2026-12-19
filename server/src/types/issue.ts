export type IssueDraft = {
    title: string;
    body: string;
};

export type Issue = {
    number: number;
    title: string;
    body: string | null;
};
