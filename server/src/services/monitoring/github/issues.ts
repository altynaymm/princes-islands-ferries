import type { Issue, IssueDraft } from '../../../types/issue';

// Depo herkese açık: kaydı herkes açabilir, etiketi yalnızca depo sahibi ve görevler koyabilir.
export type IssueLabel = 'tarife-bildirimi' | 'tarife-sorunu';

const ALREADY_EXISTS = 422;

const request = (method: string, path: string, body?: object): Promise<Response> =>
    fetch(`${process.env.GITHUB_API_URL}/repos/${process.env.GITHUB_REPOSITORY}${path}`, {
        method,
        headers: {
            accept: 'application/vnd.github+json',
            authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
        body: body && JSON.stringify(body),
    });

const ensureSuccess = (response: Response): void => {
    if (!response.ok) throw new Error(`GitHub ${response.status} döndürdü: ${response.url}`);
};

const ensureLabel = async (label: IssueLabel): Promise<void> => {
    const response = await request('POST', '/labels', { name: label, color: 'ffc44d' });
    if (response.status !== ALREADY_EXISTS) ensureSuccess(response);
};

// En yeni kayıt başta.
export const fetchIssues = async (label: IssueLabel, state: 'open' | 'all'): Promise<Issue[]> => {
    const response = await request('GET', `/issues?labels=${label}&state=${state}`);
    ensureSuccess(response);
    return (await response.json()) as Issue[];
};

// Kayıt depo sahibine atanır; GitHub bu yüzden ona e-posta gönderir.
export const openIssue = async (label: IssueLabel, draft: IssueDraft): Promise<void> => {
    await ensureLabel(label);
    const assignees = [process.env.GITHUB_REPOSITORY_OWNER];
    ensureSuccess(await request('POST', '/issues', { ...draft, labels: [label], assignees }));
};

export const closeIssue = async ({ number }: Issue, comment: string): Promise<void> => {
    ensureSuccess(await request('POST', `/issues/${number}/comments`, { body: comment }));
    ensureSuccess(await request('PATCH', `/issues/${number}`, { state: 'closed' }));
};
