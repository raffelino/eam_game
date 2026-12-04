import type { Answer, Task, Unit } from './types';

const isList = (a: Answer): a is string[] => Array.isArray(a);
const isMap = (a: Answer): a is Record<string, string> => typeof a === 'object' && !Array.isArray(a);

/** Prüft eine Antwort gegen die Lösung einer Aufgabe. Falsche Antwortformen zählen als falsch. */
export function checkAnswer(task: Task, answer: Answer): boolean {
  switch (task.type) {
    case 'single':
      return answer === task.correct;
    case 'multi':
      return isList(answer) && answer.length === task.correct.length && task.correct.every((id) => answer.includes(id));
    case 'order':
      return isList(answer) && answer.join('\n') === task.items.map((i) => i.id).join('\n');
    case 'match':
      return isMap(answer) && task.pairs.every((p) => answer[p.id] === p.id);
    case 'sort':
      return isMap(answer) && task.items.every((i) => answer[i.id] === i.category);
  }
}

export interface Session {
  unit: Unit;
  /** Noch offene Aufgaben; Einträge mit retry=true sind Wiederholungen. */
  queue: { task: Task; retry: boolean }[];
  correctFirstTry: number;
  correctRetry: number;
}

export const startSession = (unit: Unit): Session => ({
  unit,
  queue: unit.tasks.map((task) => ({ task, retry: false })),
  correctFirstTry: 0,
  correctRetry: 0,
});

export const currentTask = (s: Session): Task | undefined => s.queue[0]?.task;
export const isRetry = (s: Session): boolean => s.queue[0]?.retry ?? false;
export const isFinished = (s: Session): boolean => s.queue.length === 0;

export function submit(s: Session, answer: Answer): { session: Session; correct: boolean } {
  const [head, ...rest] = s.queue;
  const correct = checkAnswer(head.task, answer);
  const session: Session = {
    ...s,
    queue: !correct && !head.retry ? [...rest, { task: head.task, retry: true }] : rest,
    correctFirstTry: s.correctFirstTry + (correct && !head.retry ? 1 : 0),
    correctRetry: s.correctRetry + (correct && head.retry ? 1 : 0),
  };
  return { session, correct };
}

export function starsFor(correct: number, total: number): number {
  const ratio = correct / total;
  return ratio >= 1 ? 3 : ratio >= 0.75 ? 2 : ratio >= 0.5 ? 1 : 0;
}

export interface SessionResult {
  correctFirstTry: number;
  total: number;
  stars: number;
  xp: number;
}

export const sessionResult = (s: Session): SessionResult => ({
  correctFirstTry: s.correctFirstTry,
  total: s.unit.tasks.length,
  stars: starsFor(s.correctFirstTry, s.unit.tasks.length),
  xp: 10 * s.correctFirstTry + 5 * s.correctRetry,
});
