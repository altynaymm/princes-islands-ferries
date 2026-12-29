import type { Issue, IssueDraft } from '../../../types/issue';

// Kaydı açık olan sorun yeniden bildirilmez; düzelen sorunun kaydı kapatılır.
export const compareIssues = (open: Issue[], current: IssueDraft[]) => {
    const openTitles = open.map(({ title }) => title);
    const currentTitles = current.map(({ title }) => title);

    return {
        toOpen: current.filter(({ title }) => !openTitles.includes(title)),
        toClose: open.filter(({ title }) => !currentTitles.includes(title)),
    };
};
