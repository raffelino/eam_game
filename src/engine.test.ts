import { describe, expect, it } from 'vitest';
import { checkAnswer } from './engine';
import type { Task } from './types';

const base = { prompt: 'p', explanation: 'e' };

describe('checkAnswer', () => {
  const single: Task = { ...base, id: 's', type: 'single', options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }], correct: 'b' };
  it('Einfachauswahl: nur die richtige Option zählt', () => {
    expect(checkAnswer(single, 'b')).toBe(true);
    expect(checkAnswer(single, 'a')).toBe(false);
  });

  const multi: Task = {
    ...base, id: 'm', type: 'multi',
    options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'C' }],
    correct: ['a', 'c'],
  };
  it('Mehrfachauswahl: genau die richtige Menge, Reihenfolge egal', () => {
    expect(checkAnswer(multi, ['c', 'a'])).toBe(true);
    expect(checkAnswer(multi, ['a'])).toBe(false);
    expect(checkAnswer(multi, ['a', 'b', 'c'])).toBe(false);
  });

  const match: Task = {
    ...base, id: 'z', type: 'match',
    pairs: [{ id: 'x', term: 'X', definition: 'dx' }, { id: 'y', term: 'Y', definition: 'dy' }],
  };
  it('Zuordnung: jeder Begriff muss auf seine eigene Erklärung zeigen', () => {
    expect(checkAnswer(match, { x: 'x', y: 'y' })).toBe(true);
    expect(checkAnswer(match, { x: 'y', y: 'x' })).toBe(false);
    expect(checkAnswer(match, { x: 'x' })).toBe(false);
  });

  const order: Task = { ...base, id: 'o', type: 'order', items: [{ id: '1', text: '1' }, { id: '2', text: '2' }, { id: '3', text: '3' }] };
  it('Reihenfolge: muss exakt der hinterlegten Reihenfolge entsprechen', () => {
    expect(checkAnswer(order, ['1', '2', '3'])).toBe(true);
    expect(checkAnswer(order, ['2', '1', '3'])).toBe(false);
  });

  const sort: Task = {
    ...base, id: 't', type: 'sort',
    categories: [{ id: 'I', text: 'Invest' }, { id: 'E', text: 'Eliminate' }],
    items: [{ id: 'k', text: 'KOPS', category: 'E' }, { id: 's', text: 'Schadenportal', category: 'I' }],
  };
  it('Einsortieren: alle Elemente in der richtigen Kategorie', () => {
    expect(checkAnswer(sort, { k: 'E', s: 'I' })).toBe(true);
    expect(checkAnswer(sort, { k: 'I', s: 'I' })).toBe(false);
    expect(checkAnswer(sort, { s: 'I' })).toBe(false);
  });

  it('falsche Antwortform gilt als falsch statt zu werfen', () => {
    expect(checkAnswer(single, ['b'])).toBe(false);
    expect(checkAnswer(multi, 'a')).toBe(false);
    expect(checkAnswer(sort, 'x')).toBe(false);
  });
});

import { startSession, currentTask, submit, isFinished, sessionResult, starsFor } from './engine';
import type { Unit } from './types';

const t = (id: string): Task => ({ ...base, id, type: 'single', options: [{ id: 'r', text: 'R' }, { id: 'f', text: 'F' }], correct: 'r' });
const unit: Unit = { id: 'u', kind: 'lesson', title: 'U', tasks: [t('1'), t('2'), t('3'), t('4')] };

/** Spielt eine Einheit mit einer Antwortfolge ('r' richtig, 'f' falsch) durch. */
function play(answers: string[]) {
  let s = startSession(unit);
  const seen: string[] = [];
  for (const a of answers) {
    seen.push(currentTask(s)!.id);
    s = submit(s, a).session;
  }
  return { s, seen };
}

describe('Einheit durchspielen', () => {
  it('alles richtig: Einheit endet nach allen Aufgaben, 3 Sterne, 40 XP', () => {
    const { s, seen } = play(['r', 'r', 'r', 'r']);
    expect(seen).toEqual(['1', '2', '3', '4']);
    expect(isFinished(s)).toBe(true);
    expect(sessionResult(s)).toEqual({ correctFirstTry: 4, total: 4, stars: 3, xp: 40 });
  });

  it('falsche Aufgaben kommen am Ende genau einmal wieder', () => {
    const { s, seen } = play(['f', 'r', 'f', 'r', 'r', 'f']);
    expect(seen).toEqual(['1', '2', '3', '4', '1', '3']);
    expect(isFinished(s)).toBe(true);
    // 2 beim ersten Mal richtig (20 XP) + 1 in der Wiederholung (5 XP); 2/4 = 50 % → 1 Stern
    expect(sessionResult(s)).toEqual({ correctFirstTry: 2, total: 4, stars: 1, xp: 25 });
  });

  it('submit meldet, ob die Antwort richtig war', () => {
    const s = startSession(unit);
    expect(submit(s, 'r').correct).toBe(true);
    expect(submit(s, 'f').correct).toBe(false);
  });

  it('Sterne-Schwellen: 100 % → 3, ≥ 75 % → 2, ≥ 50 % → 1, sonst 0', () => {
    expect([starsFor(4, 4), starsFor(3, 4), starsFor(2, 4), starsFor(1, 4)]).toEqual([3, 2, 1, 0]);
    expect(starsFor(4, 6)).toBe(1); // 66 %
  });
});
