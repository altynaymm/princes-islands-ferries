import type { IssueDraft } from '../../../types/issue';
import type { TimetableRoute } from '../../../types/timetable';
import type { FailedSource } from '../../refresh/load-schedules';

type Provider = TimetableRoute['provider'];

const PROVIDER_NAMES: Record<Provider, string> = {
    sehirhatlari: 'Şehir Hatları',
    mavimarmara: 'Mavi Marmara',
    'prens-tur': 'Prens Tur',
};

const formatDate = (iso: string): string =>
    new Date(iso).toLocaleString('tr-TR', {
        timeZone: 'Europe/Istanbul',
        dateStyle: 'long',
        timeStyle: 'short',
    });

const createStaleIssue = (provider: Provider, routes: TimetableRoute[], failed: FailedSource[]): IssueDraft => {
    const errors = failed.filter(({ id }) => id.startsWith(provider)).map(({ error }) => error);

    return {
        title: `${PROVIDER_NAMES[provider]} tarifesi yenilenemiyor`,
        body: [
            'Uygulama bu hatlarda eski saatleri gösteriyor:',
            '',
            ...routes.map(({ lineName, updatedAt }) => `- ${lineName}, son okuma ${formatDate(updatedAt)}`),
            '',
            ...[...new Set(errors)].map((error) => `Son hata: \`${error}\``),
            '',
            'Bu kayıt açık kaldıkça aynı taşıyıcı için yeni e-posta gelmez. Tarife yeniden okununca kendiliğinden kapanır.',
        ].join('\n'),
    };
};

// Her taşıyıcı için tek kayıt: bir site kapanınca bütün hatları birlikte eskir.
export const createStaleIssues = (routes: TimetableRoute[], failed: FailedSource[]): IssueDraft[] =>
    [...new Set(routes.map(({ provider }) => provider))].map((provider) =>
        createStaleIssue(
            provider,
            routes.filter((route) => route.provider === provider),
            failed,
        ),
    );
