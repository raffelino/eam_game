import { useMemo } from 'preact/hooks';
import type { Answer, Option, Task } from './types';

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Startantwort je Aufgabentyp. Reihenfolge-Aufgaben starten gemischt, aber nie schon richtig. */
export function initialAnswer(task: Task): Answer | null {
  if (task.type === 'multi') return [];
  if (task.type === 'match' || task.type === 'sort') return {};
  if (task.type === 'order') {
    const ids = task.items.map((i) => i.id);
    let s = shuffle(ids);
    while (ids.length > 1 && s.join() === ids.join()) s = shuffle(ids);
    return s;
  }
  return null;
}

/** Ist die Antwort vollständig genug zum Prüfen? */
export function isComplete(task: Task, a: Answer | null): boolean {
  if (a === null) return false;
  if (task.type === 'multi') return (a as string[]).length > 0;
  if (task.type === 'match') return task.pairs.every((p) => (a as Record<string, string>)[p.id]);
  if (task.type === 'sort') return task.items.every((i) => (a as Record<string, string>)[i.id]);
  return true;
}

interface Props {
  task: Task;
  answer: Answer | null;
  onChange: (a: Answer) => void;
  /** Nach dem Prüfen: Eingaben gesperrt, Lösung wird markiert. */
  revealed: boolean;
}

const Mark = ({ ok }: { ok: boolean }) => (
  <span class={ok ? 'mark ok' : 'mark bad'} role="img" aria-label={ok ? 'richtig' : 'falsch'}>
    {ok ? '✓' : '✗'}
  </span>
);

export function TaskView({ task, answer, onChange, revealed }: Props) {
  const options = useMemo(() => ('options' in task ? shuffle(task.options) : []), [task]);
  const definitions = useMemo(() => (task.type === 'match' ? shuffle(task.pairs) : []), [task]);

  switch (task.type) {
    case 'single':
    case 'multi': {
      const multi = task.type === 'multi';
      const chosen = (o: Option) => (multi ? (answer as string[]).includes(o.id) : answer === o.id);
      const right = (o: Option) => (multi ? task.correct.includes(o.id) : task.correct === o.id);
      return (
        <fieldset class="choices">
          <legend class="sr-only">{multi ? 'Alle zutreffenden auswählen' : 'Eine Antwort auswählen'}</legend>
          {multi && <p class="hint">Mehrere Antworten möglich</p>}
          {options.map((o) => (
            <label
              key={o.id}
              class={`choice ${chosen(o) ? 'chosen' : ''} ${revealed && right(o) ? 'is-right' : ''} ${revealed && chosen(o) && !right(o) ? 'is-wrong' : ''}`}
            >
              <input
                type={multi ? 'checkbox' : 'radio'}
                name={task.id}
                checked={chosen(o)}
                disabled={revealed}
                onChange={() =>
                  onChange(multi ? (chosen(o) ? (answer as string[]).filter((x) => x !== o.id) : [...(answer as string[]), o.id]) : o.id)
                }
              />
              <span>{o.text}</span>
              {revealed && (right(o) || chosen(o)) && <Mark ok={right(o)} />}
            </label>
          ))}
        </fieldset>
      );
    }

    case 'match': {
      const a = answer as Record<string, string>;
      return (
        <div class="pairs">
          {task.pairs.map((p) => (
            <div class="pair" key={p.id}>
              <label for={`${task.id}-${p.id}`} class="term">
                {p.term} {revealed && <Mark ok={a[p.id] === p.id} />}
              </label>
              <select id={`${task.id}-${p.id}`} value={a[p.id] ?? ''} disabled={revealed} onChange={(e) => onChange({ ...a, [p.id]: e.currentTarget.value })}>
                <option value="" disabled>
                  Erklärung wählen …
                </option>
                {definitions.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.definition}
                  </option>
                ))}
              </select>
              {revealed && a[p.id] !== p.id && <p class="solution">Richtig: {p.definition}</p>}
            </div>
          ))}
        </div>
      );
    }

    case 'sort': {
      const a = answer as Record<string, string>;
      return (
        <div class="sort">
          {task.items.map((item) => (
            <fieldset class="sort-item" key={item.id}>
              <legend>
                {item.text} {revealed && <Mark ok={a[item.id] === item.category} />}
              </legend>
              <div class="chips">
                {task.categories.map((c) => (
                  <label key={c.id} class={`chip ${a[item.id] === c.id ? 'chosen' : ''} ${revealed && item.category === c.id ? 'is-right' : ''}`}>
                    <input
                      type="radio"
                      name={`${task.id}-${item.id}`}
                      checked={a[item.id] === c.id}
                      disabled={revealed}
                      onChange={() => onChange({ ...a, [item.id]: c.id })}
                    />
                    {c.text}
                    {revealed && item.category === c.id && <Mark ok />}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      );
    }

    case 'order': {
      const ids = answer as string[];
      const text = (id: string) => task.items.find((i) => i.id === id)!.text;
      const move = (i: number, d: number) => {
        const next = [...ids];
        [next[i], next[i + d]] = [next[i + d], next[i]];
        onChange(next);
      };
      return (
        <div>
          <p class="hint">Mit den Pfeilen in die richtige Reihenfolge bringen</p>
          <ol class="order">
            {ids.map((id, i) => (
              <li key={id} class="order-item">
                <span class="pos">{i + 1}</span>
                <span class="order-text">
                  {text(id)} {revealed && <Mark ok={task.items[i].id === id} />}
                </span>
                {!revealed && (
                  <span class="moves">
                    <button type="button" class="icon-btn" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`„${text(id)}“ nach oben`}>
                      ↑
                    </button>
                    <button type="button" class="icon-btn" disabled={i === ids.length - 1} onClick={() => move(i, 1)} aria-label={`„${text(id)}“ nach unten`}>
                      ↓
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ol>
          {revealed && ids.join() !== task.items.map((i) => i.id).join() && (
            <p class="solution">Richtig: {task.items.map((i) => i.text).join(' → ')}</p>
          )}
        </div>
      );
    }
  }
}
