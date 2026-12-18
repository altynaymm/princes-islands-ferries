import type { ReportIssue } from './report-issue';

// Depo herkese açık: kaydı herkes açabilir, etiketi yalnızca depo sahibi ve görevler koyabilir.
const LABEL = 'tarife-bildirimi';

const ALREADY_EXISTS = 422;

const request = (path: string, body?: object): Promise<Response> =>
    fetch(`${process.env.GITHUB_API_URL}/repos/${process.env.GITHUB_REPOSITORY}${path}`, {
        method: body ? 'POST' : 'GET',
        headers: {
            accept: 'application/vnd.github+json',
            authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
        body: body && JSON.stringify(body),
    });

const ensureSuccess = (response: Response): void => {
    if (!response.ok) throw new Error(`GitHub ${response.status} döndürdü: ${response.url}`);
};

export const fetchLastIssueBody = async (): Promise<string | null> => {
    const response = await request(`/issues?labels=${LABEL}&state=all&per_page=1`);
    ensureSuccess(response);
    const [issue] = (await response.json()) as { body: string | null }[];
    return issue?.body ?? null;
};

// Kayıt depo sahibine atanır; GitHub bu yüzden ona e-posta gönderir.
export const openIssue = async ({ title, body }: ReportIssue): Promise<void> => {
    const label = await request('/labels', { name: LABEL, color: 'ffc44d' });
    if (label.status !== ALREADY_EXISTS) ensureSuccess(label);

    ensureSuccess(
        await request('/issues', {
            title,
            body,
            labels: [LABEL],
            assignees: [process.env.GITHUB_REPOSITORY_OWNER],
        }),
    );
};
