import { REPORT_KINDS, type Report } from '../../../types/report';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const isOptionalTime = (value: unknown): value is string | undefined =>
    value === undefined || (typeof value === 'string' && TIME.test(value));

// Dışarıdan gelen veri: yalnızca bilinen türler, bilinen iskeleler ve gerçek saatler geçer.
export const parseReport = (input: unknown, stations: string[]): Report | null => {
    if (typeof input !== 'object' || input === null) return null;

    const { kind, from, to, departureTime, actualTime } = input as Record<string, unknown>;
    const knownKind = REPORT_KINDS.find((known) => known === kind);
    const knownFrom = stations.find((station) => station === from);
    const knownTo = stations.find((station) => station === to);

    if (!knownKind || !knownFrom || !knownTo) return null;
    if (!isOptionalTime(departureTime) || !isOptionalTime(actualTime)) return null;
    return { kind: knownKind, from: knownFrom, to: knownTo, departureTime, actualTime };
};
