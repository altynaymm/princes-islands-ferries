import type { Issue, IssueDraft } from '../../../types/issue';

// A problem with an open issue isn't reported again; the issue of a fixed problem is closed.
export const compareIssues = (open: Issue[], current: IssueDraft[]) => {
    const openTitles = open.map(({ title }) => title);
    const currentTitles = current.map(({ title }) => title);

    return {
        toOpen: current.filter(({ title }) => !openTitles.includes(title)),
        toClose: open.filter(({ title }) => !currentTitles.includes(title)),
    };
};
