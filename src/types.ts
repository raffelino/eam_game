// Domänentypen – Begriffe siehe GLOSSARY.md

export interface Option {
  id: string;
  text: string;
}

interface TaskBase {
  id: string;
  /** Die Fragestellung. */
  prompt: string;
  /** Wird nach der Antwort angezeigt – erklärt, warum die Lösung stimmt. */
  explanation: string;
}

/** Einfachauswahl: genau eine Option ist richtig. */
export interface SingleTask extends TaskBase {
  type: 'single';
  options: Option[];
  correct: string;
}

/** Mehrfachauswahl: alle zutreffenden Optionen markieren. */
export interface MultiTask extends TaskBase {
  type: 'multi';
  options: Option[];
  correct: string[];
}

/** Zuordnung: jedem Begriff die passende Erklärung zuordnen. */
export interface MatchTask extends TaskBase {
  type: 'match';
  pairs: { id: string; term: string; definition: string }[];
}

/** Reihenfolge: items sind in der RICHTIGEN Reihenfolge angegeben, die UI mischt. */
export interface OrderTask extends TaskBase {
  type: 'order';
  items: Option[];
}

/** Einsortieren: jedes Element in die richtige Kategorie. */
export interface SortTask extends TaskBase {
  type: 'sort';
  categories: Option[];
  items: (Option & { category: string })[];
}

export type Task = SingleTask | MultiTask | MatchTask | OrderTask | SortTask;

/** Antwortformen je Aufgabentyp. */
export type Answer =
  | string // single: Option-ID
  | string[] // multi: gewählte IDs | order: IDs in gewählter Reihenfolge
  | Record<string, string>; // match: term-ID → pair-ID der gewählten Erklärung | sort: item-ID → Kategorie-ID

export interface Unit {
  id: string;
  kind: 'lesson' | 'case';
  title: string;
  /** Nur bei Fällen: Ausgangslage bei der Westlicht Versicherung AG. */
  briefing?: string;
  tasks: Task[];
}

export interface Module {
  id: string;
  title: string;
  /** Ein Satz: worum geht es? */
  summary: string;
  lessons: Unit[];
  case: Unit;
}
