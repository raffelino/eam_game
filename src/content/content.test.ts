import { describe, expect, it } from 'vitest';
import { modules } from './index';
import type { Task } from '../types';

const units = modules.flatMap((m) => [...m.lessons, m.case]);
const tasks = units.flatMap((u) => u.tasks);
const unique = (xs: string[]) => new Set(xs).size === xs.length;

/** Gibt Probleme einer Aufgabe zurück (leer = ok). */
function problems(t: Task): string[] {
  const p: string[] = [];
  if (!t.prompt.trim()) p.push('leere Fragestellung');
  if (!t.explanation.trim()) p.push('keine Erklärung');
  switch (t.type) {
    case 'single':
      if (t.options.length < 3) p.push('weniger als 3 Optionen');
      if (!unique(t.options.map((o) => o.id))) p.push('doppelte Options-IDs');
      if (!t.options.some((o) => o.id === t.correct)) p.push('Lösung ist keine Option');
      break;
    case 'multi':
      if (!unique(t.options.map((o) => o.id))) p.push('doppelte Options-IDs');
      if (t.correct.length < 1 || t.correct.length >= t.options.length) p.push('unsinnige Anzahl richtiger Optionen');
      if (!t.correct.every((c) => t.options.some((o) => o.id === c))) p.push('Lösung ist keine Option');
      break;
    case 'match':
      if (t.pairs.length < 2) p.push('weniger als 2 Paare');
      if (!unique(t.pairs.map((x) => x.id)) || !unique(t.pairs.map((x) => x.definition))) p.push('doppelte Paare');
      break;
    case 'order':
      if (t.items.length < 3) p.push('weniger als 3 Elemente');
      if (!unique(t.items.map((i) => i.id))) p.push('doppelte IDs');
      break;
    case 'sort':
      if (t.categories.length < 2) p.push('weniger als 2 Kategorien');
      if (!unique(t.items.map((i) => i.id))) p.push('doppelte IDs');
      if (!t.items.every((i) => t.categories.some((c) => c.id === i.category))) p.push('unbekannte Kategorie');
      break;
  }
  return p;
}

describe('Lerninhalte', () => {
  it('Einheiten- und Aufgaben-IDs sind global eindeutig', () => {
    expect(unique(units.map((u) => u.id))).toBe(true);
    expect(unique(tasks.map((t) => t.id))).toBe(true);
  });

  it('jede Aufgabe ist in sich stimmig', () => {
    const bad = tasks.map((t) => [t.id, problems(t)] as const).filter(([, p]) => p.length);
    expect(bad).toEqual([]);
  });

  it.each(modules.map((m) => [m.id, m] as const))('Modul %s: Lektionen, Fall mit Briefing, alle Aufgabentypen', (_, m) => {
    expect(m.lessons.length).toBeGreaterThanOrEqual(2);
    expect(m.lessons.every((l) => l.kind === 'lesson' && l.tasks.length >= 5)).toBe(true);
    expect(m.case.kind).toBe('case');
    expect(m.case.briefing?.trim()).toBeTruthy();
    expect(m.case.tasks.length).toBeGreaterThanOrEqual(5);
    const types = new Set([...m.lessons, m.case].flatMap((u) => u.tasks.map((t) => t.type)));
    expect([...types].sort()).toEqual(['match', 'multi', 'order', 'single', 'sort']);
  });
});
