import { describe, expect, it } from 'vitest';
import { currentStreak, emptyProgress, exportCode, importCode, isUnlocked, loadProgress, rankFor, recordResult, saveProgress } from './progress';
import type { Module, Unit } from './types';

const res = (stars: number, xp = 30) => ({ correctFirstTry: 0, total: 0, stars, xp });

describe('recordResult', () => {
  it('summiert XP und behält die beste Sternzahl', () => {
    let p = recordResult(emptyProgress(), 'm1-l1', res(3, 60), '2026-12-01');
    p = recordResult(p, 'm1-l1', res(1, 20), '2026-12-01');
    expect(p.xp).toBe(80);
    expect(p.units['m1-l1'].stars).toBe(3);
  });

  it('Serie: gleicher Tag zählt einmal, Folgetag erhöht, Lücke setzt auf 1 zurück', () => {
    let p = recordResult(emptyProgress(), 'a', res(1), '2026-12-01');
    p = recordResult(p, 'b', res(1), '2026-12-01');
    expect(p.streak).toBe(1);
    p = recordResult(p, 'c', res(1), '2026-12-02');
    expect(p.streak).toBe(2);
    p = recordResult(p, 'd', res(1), '2026-12-05');
    expect(p.streak).toBe(1);
  });

  it('Serie über Monatsgrenzen hinweg', () => {
    let p = recordResult(emptyProgress(), 'a', res(1), '2026-11-30');
    p = recordResult(p, 'b', res(1), '2026-12-01');
    expect(p.streak).toBe(2);
  });
});

describe('currentStreak', () => {
  const p = recordResult(emptyProgress(), 'a', res(1), '2026-12-01');
  it('gilt heute und morgen noch, danach ist sie gerissen', () => {
    expect(currentStreak(p, '2026-12-01')).toBe(1);
    expect(currentStreak(p, '2026-12-02')).toBe(1);
    expect(currentStreak(p, '2026-12-03')).toBe(0);
  });
});

describe('isUnlocked', () => {
  const u = (id: string, kind: Unit['kind'] = 'lesson'): Unit => ({ id, kind, title: id, tasks: [] });
  const m: Module = { id: 'm', title: 'M', summary: '', lessons: [u('l1'), u('l2')], case: u('fall', 'case') };

  it('erste Lektion ist frei, weitere erst nach Bestehen der vorigen, Fall nach allen Lektionen', () => {
    let p = emptyProgress();
    expect([isUnlocked(p, m, 'l1'), isUnlocked(p, m, 'l2'), isUnlocked(p, m, 'fall')]).toEqual([true, false, false]);
    p = recordResult(p, 'l1', res(0), '2026-12-01');
    expect(isUnlocked(p, m, 'l2')).toBe(false); // 0 Sterne = nicht bestanden
    p = recordResult(p, 'l1', res(1), '2026-12-01');
    expect([isUnlocked(p, m, 'l2'), isUnlocked(p, m, 'fall')]).toEqual([true, false]);
    p = recordResult(p, 'l2', res(2), '2026-12-01');
    expect(isUnlocked(p, m, 'fall')).toBe(true);
  });
});

describe('rankFor', () => {
  it('ordnet XP-Stände den Rängen zu', () => {
    expect([0, 149, 150, 500, 1200, 2000, 9999].map(rankFor)).toEqual([
      'Praktikant:in', 'Praktikant:in', 'Junior Architect', 'Architect', 'Senior Architect', 'Chief Architect', 'Chief Architect',
    ]);
  });
});

describe('Speichern und Laden', () => {
  const memory = () => {
    const data: Record<string, string> = {};
    return { getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v), data };
  };

  it('Rundreise über den Speicher', () => {
    const s = memory();
    const p = recordResult(emptyProgress(), 'a', res(2), '2026-12-01');
    saveProgress(s, p);
    expect(loadProgress(s)).toEqual(p);
  });

  it('leerer oder kaputter Speicher ergibt leeren Fortschritt', () => {
    const s = memory();
    expect(loadProgress(s)).toEqual(emptyProgress());
    s.setItem('kartograf.progress', '{kaputt');
    expect(loadProgress(s)).toEqual(emptyProgress());
    s.setItem('kartograf.progress', JSON.stringify({ version: 99 }));
    expect(loadProgress(s)).toEqual(emptyProgress());
    s.setItem('kartograf.progress', JSON.stringify({ ...emptyProgress(), units: null }));
    expect(loadProgress(s)).toEqual(emptyProgress());
  });
});

describe('Spielstand-Code', () => {
  it('Export und Import ergeben denselben Fortschritt', () => {
    const p = recordResult(emptyProgress(), 'm1-l1', res(2, 50), '2026-12-01');
    expect(importCode(exportCode(p))).toEqual(p);
  });

  it('verträgt Leerzeichen und Zeilenumbrüche beim Einfügen', () => {
    const p = recordResult(emptyProgress(), 'm1-l1', res(2, 50), '2026-12-01');
    const code = exportCode(p);
    expect(importCode(`  ${code.slice(0, 10)}\n${code.slice(10)} `)).toEqual(p);
  });

  it('lehnt kaputten oder fremden Code ab', () => {
    expect(importCode('')).toBeNull();
    expect(importCode('kein code!')).toBeNull();
    expect(importCode(btoa('{"version":2}'))).toBeNull();
  });
});
