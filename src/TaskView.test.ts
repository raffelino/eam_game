import { describe, expect, it } from 'vitest';
import { initialAnswer, isComplete } from './TaskView';
import type { Task } from './types';

const base = { prompt: 'p', explanation: 'e' };
const items = ['1', '2', '3'].map((id) => ({ id, text: id }));

describe('Startantwort und Vollständigkeit', () => {
  it('Reihenfolge startet nie bereits gelöst', () => {
    const order: Task = { ...base, id: 'o', type: 'order', items };
    for (let i = 0; i < 50; i++) expect(initialAnswer(order)).not.toEqual(['1', '2', '3']);
  });

  it('Einsortieren ist erst vollständig, wenn jedes Element eine Kategorie hat', () => {
    const sort: Task = { ...base, id: 's', type: 'sort', categories: [{ id: 'a', text: 'A' }], items: items.map((i) => ({ ...i, category: 'a' })) };
    expect(isComplete(sort, initialAnswer(sort))).toBe(false);
    expect(isComplete(sort, { 1: 'a', 2: 'a' })).toBe(false);
    expect(isComplete(sort, { 1: 'a', 2: 'a', 3: 'a' })).toBe(true);
  });

  it('Einfachauswahl braucht eine Wahl, Mehrfachauswahl mindestens eine', () => {
    const single: Task = { ...base, id: 'x', type: 'single', options: items, correct: '1' };
    const multi: Task = { ...base, id: 'y', type: 'multi', options: items, correct: ['1'] };
    expect(isComplete(single, initialAnswer(single))).toBe(false);
    expect(isComplete(multi, initialAnswer(multi))).toBe(false);
    expect(isComplete(multi, ['2'])).toBe(true);
  });
});
