import { describe, expect, it } from 'vitest';
import { glossary, searchGlossary } from './glossary';
import { modules } from './content';

describe('Glossar', () => {
  it('Begriffe sind eindeutig und verweisen auf existierende Module', () => {
    const terms = glossary.map((e) => e.term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
    const ids = modules.map((m) => m.id);
    expect(glossary.filter((e) => !ids.includes(e.module))).toEqual([]);
    expect(glossary.every((e) => e.definition.trim().length > 10)).toBe(true);
  });

  it('Suche findet Begriff und Erklärung, ignoriert Groß-/Kleinschreibung', () => {
    const entries = [
      { term: 'Capability', definition: 'Fähigkeit des Unternehmens', module: 'm2' },
      { term: 'Plateau', definition: 'Stabiler Zustand einer Architektur', module: 'm7' },
    ];
    expect(searchGlossary(entries, 'capa').map((e) => e.term)).toEqual(['Capability']);
    expect(searchGlossary(entries, 'ZUSTAND').map((e) => e.term)).toEqual(['Plateau']);
    expect(searchGlossary(entries, '  ')).toEqual(entries);
  });
});
