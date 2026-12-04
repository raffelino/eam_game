import type { SessionResult } from './engine';
import type { Module } from './types';

export interface Progress {
  version: 1;
  xp: number;
  units: Record<string, { stars: number }>;
  streak: number;
  /** Letzter Tag mit abgeschlossener Einheit, YYYY-MM-DD (lokale Zeit). */
  lastDay: string | null;
}

const KEY = 'kartograf.progress';

export const emptyProgress = (): Progress => ({ version: 1, xp: 0, units: {}, streak: 0, lastDay: null });

/** Lokales Datum als YYYY-MM-DD. */
export const today = (d = new Date()): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const dayBefore = (day: string): string => {
  const [y, m, d] = day.split('-').map(Number);
  return today(new Date(y, m - 1, d - 1));
};

export function recordResult(p: Progress, unitId: string, r: SessionResult, day: string): Progress {
  const streak = p.lastDay === day ? p.streak : p.lastDay === dayBefore(day) ? p.streak + 1 : 1;
  const best = Math.max(r.stars, p.units[unitId]?.stars ?? 0);
  return { ...p, xp: p.xp + r.xp, units: { ...p.units, [unitId]: { stars: best } }, streak, lastDay: day };
}

/** Die Serie, wie sie heute gilt: gerissen, wenn gestern und heute nichts abgeschlossen wurde. */
export const currentStreak = (p: Progress, day: string): number =>
  p.lastDay === day || p.lastDay === dayBefore(day) ? p.streak : 0;

export const isPassed = (p: Progress, unitId: string): boolean => (p.units[unitId]?.stars ?? 0) >= 1;

export function isUnlocked(p: Progress, m: Module, unitId: string): boolean {
  if (unitId === m.case.id) return m.lessons.every((l) => isPassed(p, l.id));
  const i = m.lessons.findIndex((l) => l.id === unitId);
  return i === 0 || (i > 0 && isPassed(p, m.lessons[i - 1].id));
}

const RANKS: [number, string][] = [
  [2000, 'Chief Architect'],
  [1200, 'Senior Architect'],
  [500, 'Architect'],
  [150, 'Junior Architect'],
  [0, 'Praktikant:in'],
];
export const rankFor = (xp: number): string => RANKS.find(([min]) => xp >= min)![1];

type Storage = { getItem(k: string): string | null; setItem(k: string, v: string): void };

/** Prüft Daten unbekannter Herkunft (Speicher, eingefügter Code). */
function parseProgress(json: string | null): Progress | null {
  try {
    const p = JSON.parse(json ?? 'null');
    const ok =
      p?.version === 1 && typeof p.xp === 'number' && typeof p.streak === 'number' &&
      p.units !== null && typeof p.units === 'object' && (p.lastDay === null || typeof p.lastDay === 'string');
    return ok ? p : null;
  } catch {
    return null;
  }
}

export const loadProgress = (s: Pick<Storage, 'getItem'>): Progress => parseProgress(s.getItem(KEY)) ?? emptyProgress();

/** Spielstand als kopierbarer Code, um ihn auf ein anderes Gerät oder in einen anderen Browser mitzunehmen. */
export const exportCode = (p: Progress): string => btoa(JSON.stringify(p));

export function importCode(code: string): Progress | null {
  try {
    return parseProgress(atob(code.replace(/\s/g, '')));
  } catch {
    return null;
  }
}

export const saveProgress = (s: Pick<Storage, 'setItem'>, p: Progress): void => s.setItem(KEY, JSON.stringify(p));
